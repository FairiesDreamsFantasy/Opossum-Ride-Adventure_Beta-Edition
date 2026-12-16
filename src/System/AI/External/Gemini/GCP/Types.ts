/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GcsStorageClass = "STANDARD" | "NEARLINE" | "COLDLINE" | "ARCHIVE";

export interface GcsBucketConfig {
  enabled: boolean;
  projectId: string;
  bucketName: string;
  location: string;
  storageClass: GcsStorageClass;
  objectPrefix: string;
  kmsKeyName?: string;
}

/**
 * Strictly volatile in-RAM credentials. Never written to localStorage or GCS objects.
 */
export interface GcpVolatileCredentials {
  accessToken: string;
  signedEndpointUrl: string;
}

export interface GcpSpeechToTextConfig {
  encoding: "LINEAR16" | "FLAC" | "MULAW" | "AMR";
  sampleRateHertz: number;
  languageCode: string;
  enableAutomaticPunctuation: boolean;
  model: "default" | "video" | "phone_call" | "medical";
}

export interface GcpSyncResult {
  ok: boolean;
  statusCode: number;
  mode: "uploaded" | "fetched" | "listed" | "skipped_no_auth" | "disabled" | "error";
  objectName?: string;
  message: string;
  bytes?: number;
}

export interface GcsListedObjectItem {
  name: string;
  size: number;
  updated: string;
}
