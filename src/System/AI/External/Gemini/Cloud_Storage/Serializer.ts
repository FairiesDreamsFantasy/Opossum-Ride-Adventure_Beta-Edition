/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SmartArenaConfig } from "../Smart_Arenas/Types";
import { encodeArenaToEnvelopeBytes, decodeArenaFromEnvelope } from "../Smart_Arenas/Serializer";

const decoder = new TextDecoder();

/**
 * Verifies strictly that no Gemini API keys or OAuth/Bearer tokens appear inside
 * a serialized arena payload before uploading to a potentially shared GCS bucket.
 */
export function assertCredentialFreePayload(bytes: Uint8Array): void {
  const text = decoder.decode(bytes);
  if (/AIza[0-9A-Za-z_-]{25,}/.test(text) || /"apiKey"\s*:|"accessToken"\s*:|"signedEndpointUrl"\s*:/i.test(text)) {
    throw new Error("Blocked GCS upload: detected credential-like field inside arena payload.");
  }
}

export function serializeArenaForCloud(arena: SmartArenaConfig): {
  predictableName: string;
  bytes: Uint8Array;
} {
  const { envelope, bytes } = encodeArenaToEnvelopeBytes(arena);
  assertCredentialFreePayload(bytes);
  return {
    predictableName: envelope.predictableName,
    bytes
  };
}

export function deserializeArenaFromCloud(rawText: string): SmartArenaConfig | null {
  return decodeArenaFromEnvelope(rawText, "gcs_bucket");
}
