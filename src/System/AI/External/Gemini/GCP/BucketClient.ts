/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GcsBucketConfig, GcpVolatileCredentials, GcpSyncResult, GcsListedObjectItem } from "./Types";
import { normalizeGcsObjectPrefix } from "../Smart_Arenas/Naming";

const GCS_API_BASE = "https://storage.googleapis.com/storage/v1/b";
const GCS_UPLOAD_BASE = "https://storage.googleapis.com/upload/storage/v1/b";
const GCS_TIMEOUT_MS = 12000;

export function buildGcsMediaUrl(bucketName: string, objectName: string): string {
  return `${GCS_API_BASE}/${encodeURIComponent(bucketName)}/o/${encodeURIComponent(objectName)}?alt=media`;
}

export function buildGcsUploadUrl(bucketName: string, objectName: string): string {
  return `${GCS_UPLOAD_BASE}/${encodeURIComponent(bucketName)}/o?uploadType=media&name=${encodeURIComponent(objectName)}`;
}

export function buildGcsListUrl(bucketName: string, prefix?: string): string {
  const cleanPrefix = normalizeGcsObjectPrefix(prefix);
  return `${GCS_API_BASE}/${encodeURIComponent(bucketName)}/o?prefix=${encodeURIComponent(cleanPrefix)}&maxResults=40`;
}

function isSignedGcsUrl(url: string): boolean {
  return /X-Goog-Signature=|GoogleAccessId=|Signature=/i.test(url);
}

/**
 * Uploads sanitized arena JSON bytes to Google Cloud Storage.
 * Never embeds any Gemini API keys or OAuth tokens into uploaded payloads.
 */
export async function uploadGcsObjectBytes(
  config: GcsBucketConfig,
  creds: GcpVolatileCredentials,
  objectName: string,
  bytes: Uint8Array
): Promise<GcpSyncResult> {
  if (!config.enabled) {
    return { ok: false, statusCode: 0, mode: "disabled", objectName, message: "GCS Arena Preservation is OFF." };
  }

  const bucket = config.bucketName.trim();
  if (!bucket) {
    return { ok: false, statusCode: 400, mode: "error", objectName, message: "GCS Bucket Name is empty." };
  }

  const token = creds.accessToken.trim();
  const signedEndpoint = creds.signedEndpointUrl.trim();
  if (!token && !signedEndpoint) {
    return {
      ok: false,
      statusCode: 401,
      mode: "skipped_no_auth",
      objectName,
      message: "GCS preservation enabled; enter a GCS OAuth Bearer token or Signed Endpoint URL in Insert AI to upload to your bucket."
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GCS_TIMEOUT_MS);

  try {
    let targetUrl: string;
    let method: "POST" | "PUT" = "POST";
    const headers: Record<string, string> = {
      "Content-Type": "application/json"
    };

    if (signedEndpoint) {
      if (isSignedGcsUrl(signedEndpoint)) {
        targetUrl = signedEndpoint;
        method = "PUT";
      } else {
        const sep = signedEndpoint.includes("?") ? "&" : "?";
        targetUrl = `${signedEndpoint}${sep}bucket=${encodeURIComponent(bucket)}&name=${encodeURIComponent(objectName)}`;
        method = "PUT";
        if (token) headers["Authorization"] = `Bearer ${token}`;
      }
    } else {
      targetUrl = buildGcsUploadUrl(bucket, objectName);
      method = "POST";
      headers["Authorization"] = `Bearer ${token}`;
    }

    const bodyCopy = new Uint8Array(bytes.byteLength);
    bodyCopy.set(bytes);
    const bodyBlob = new Blob([bodyCopy], { type: "application/json" });

    const resp = await fetch(targetUrl, {
      method,
      headers,
      body: bodyBlob,
      signal: controller.signal
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      return {
        ok: false,
        statusCode: resp.status,
        mode: "error",
        objectName,
        message: `GCS upload HTTP ${resp.status}${errText ? `: ${errText.slice(0, 140)}` : ""}`
      };
    }

    return {
      ok: true,
      statusCode: resp.status,
      mode: "uploaded",
      objectName,
      bytes: bytes.byteLength,
      message: `Saved ${objectName} to gs://${bucket}`
    };
  } catch (err: any) {
    return {
      ok: false,
      statusCode: 0,
      mode: "error",
      objectName,
      message: err?.name === "AbortError" ? "GCS upload timed out." : err?.message || "GCS upload failed."
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function listGcsBucketObjects(
  config: GcsBucketConfig,
  creds: GcpVolatileCredentials,
  timeoutMs: number = GCS_TIMEOUT_MS
): Promise<{ result: GcpSyncResult; items: GcsListedObjectItem[] }> {
  if (!config.enabled) {
    return {
      result: { ok: false, statusCode: 0, mode: "disabled", message: "GCS Arena Preservation is OFF." },
      items: []
    };
  }

  const bucket = config.bucketName.trim();
  if (!bucket) {
    return {
      result: { ok: false, statusCode: 400, mode: "error", message: "GCS Bucket Name is empty." },
      items: []
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(500, timeoutMs));

  try {
    const headers: Record<string, string> = {};
    if (creds.accessToken.trim()) {
      headers["Authorization"] = `Bearer ${creds.accessToken.trim()}`;
    }

    const resp = await fetch(buildGcsListUrl(bucket, config.objectPrefix), {
      method: "GET",
      headers,
      signal: controller.signal
    });

    if (!resp.ok) {
      return {
        result: {
          ok: false,
          statusCode: resp.status,
          mode: resp.status === 401 || resp.status === 403 ? "skipped_no_auth" : "error",
          message:
            resp.status === 401 || resp.status === 403
              ? `Bucket gs://${bucket} requires an OAuth Bearer token or public read permission (HTTP ${resp.status}).`
              : `GCS list HTTP ${resp.status}`
        },
        items: []
      };
    }

    const data = await resp.json();
    const rawItems = Array.isArray(data?.items) ? data.items : [];
    const items: GcsListedObjectItem[] = rawItems
      .filter((item: any) => typeof item?.name === "string" && item.name.endsWith(".json"))
      .map((item: any) => ({
        name: String(item.name),
        size: Number(item.size) || 0,
        updated: String(item.updated || item.timeCreated || new Date().toISOString())
      }));

    return {
      result: {
        ok: true,
        statusCode: resp.status,
        mode: "listed",
        message: `Listed ${items.length} arena object(s) in gs://${bucket}`
      },
      items
    };
  } catch (err: any) {
    return {
      result: {
        ok: false,
        statusCode: 0,
        mode: "error",
        message: err?.name === "AbortError" ? "GCS list request timed out." : err?.message || "GCS list failed."
      },
      items: []
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function downloadGcsObjectText(
  config: GcsBucketConfig,
  creds: GcpVolatileCredentials,
  objectName: string,
  timeoutMs: number = GCS_TIMEOUT_MS
): Promise<{ result: GcpSyncResult; text: string | null }> {
  if (!config.enabled) {
    return {
      result: { ok: false, statusCode: 0, mode: "disabled", objectName, message: "GCS Arena Preservation is OFF." },
      text: null
    };
  }

  const bucket = config.bucketName.trim();
  if (!bucket) {
    return {
      result: { ok: false, statusCode: 400, mode: "error", objectName, message: "GCS Bucket Name is empty." },
      text: null
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(500, timeoutMs));

  try {
    const headers: Record<string, string> = {};
    if (creds.accessToken.trim()) {
      headers["Authorization"] = `Bearer ${creds.accessToken.trim()}`;
    }

    const resp = await fetch(buildGcsMediaUrl(bucket, objectName), {
      method: "GET",
      headers,
      signal: controller.signal
    });

    if (!resp.ok) {
      return {
        result: {
          ok: false,
          statusCode: resp.status,
          mode: resp.status === 401 || resp.status === 403 ? "skipped_no_auth" : "error",
          objectName,
          message: `GCS fetch HTTP ${resp.status} for ${objectName}`
        },
        text: null
      };
    }

    const text = await resp.text();
    return {
      result: {
        ok: true,
        statusCode: resp.status,
        mode: "fetched",
        objectName,
        bytes: text.length,
        message: `Fetched ${objectName} from gs://${bucket}`
      },
      text
    };
  } catch (err: any) {
    return {
      result: {
        ok: false,
        statusCode: 0,
        mode: "error",
        objectName,
        message: err?.name === "AbortError" ? "GCS download timed out." : err?.message || "GCS download failed."
      },
      text: null
    };
  } finally {
    clearTimeout(timer);
  }
}
