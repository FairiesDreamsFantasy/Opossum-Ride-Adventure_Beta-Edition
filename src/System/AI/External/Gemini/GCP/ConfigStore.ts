/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GcsBucketConfig, GcpVolatileCredentials, GcsStorageClass } from "./Types";
import { normalizeGcsObjectPrefix } from "../Smart_Arenas/Naming";

export const DEFAULT_GCS_BUCKET_CONFIG: Readonly<GcsBucketConfig> = Object.freeze({
  enabled: true,
  projectId: "",
  bucketName: "opossum-ride-adventure-world-states",
  location: "us-central1",
  storageClass: "STANDARD",
  objectPrefix: "arenas/"
});

const VALID_STORAGE_CLASSES: GcsStorageClass[] = ["STANDARD", "NEARLINE", "COLDLINE", "ARCHIVE"];

export function sanitizeGcsStorageClass(val?: string): GcsStorageClass {
  const upper = String(val || "").trim().toUpperCase() as GcsStorageClass;
  return VALID_STORAGE_CLASSES.includes(upper) ? upper : "STANDARD";
}

/**
 * Volatile in-memory GCP/GCS configuration & credentials store.
 * Sensitive access tokens and signed URLs remain strictly in volatile RAM
 * and are wiped cleanly on reset/clear.
 */
export class GeminiGcpConfigStore {
  private bucketConfig: GcsBucketConfig = { ...DEFAULT_GCS_BUCKET_CONFIG };
  private volatileCredentials: GcpVolatileCredentials = {
    accessToken: "",
    signedEndpointUrl: ""
  };

  public getBucketConfig(): GcsBucketConfig {
    return { ...this.bucketConfig };
  }

  public updateBucketConfig(partial: Partial<GcsBucketConfig>): GcsBucketConfig {
    this.bucketConfig = {
      enabled: partial.enabled ?? this.bucketConfig.enabled,
      projectId: partial.projectId !== undefined ? partial.projectId.trim() : this.bucketConfig.projectId,
      bucketName:
        partial.bucketName !== undefined && partial.bucketName.trim()
          ? partial.bucketName.trim()
          : this.bucketConfig.bucketName,
      location:
        partial.location !== undefined && partial.location.trim()
          ? partial.location.trim()
          : this.bucketConfig.location,
      storageClass:
        partial.storageClass !== undefined
          ? sanitizeGcsStorageClass(partial.storageClass)
          : this.bucketConfig.storageClass,
      objectPrefix:
        partial.objectPrefix !== undefined
          ? normalizeGcsObjectPrefix(partial.objectPrefix)
          : this.bucketConfig.objectPrefix,
      kmsKeyName: partial.kmsKeyName ?? this.bucketConfig.kmsKeyName
    };
    return this.getBucketConfig();
  }

  public setVolatileCredentials(creds: Partial<GcpVolatileCredentials>): void {
    if (creds.accessToken !== undefined) {
      this.volatileCredentials.accessToken = creds.accessToken.replace(/^Bearer\s+/i, "").trim();
    }
    if (creds.signedEndpointUrl !== undefined) {
      this.volatileCredentials.signedEndpointUrl = creds.signedEndpointUrl.trim();
    }
  }

  public getVolatileCredentials(): GcpVolatileCredentials {
    return { ...this.volatileCredentials };
  }

  public hasWriteCredentials(): boolean {
    return (
      this.volatileCredentials.accessToken.length > 0 ||
      this.volatileCredentials.signedEndpointUrl.length > 0
    );
  }

  public clearVolatileCredentials(): void {
    this.volatileCredentials = {
      accessToken: "",
      signedEndpointUrl: ""
    };
  }

  public resetToDefaults(): void {
    this.bucketConfig = { ...DEFAULT_GCS_BUCKET_CONFIG };
    this.clearVolatileCredentials();
  }
}
