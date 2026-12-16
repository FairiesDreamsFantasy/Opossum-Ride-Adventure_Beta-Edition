/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from "./Types";
export * from "./ConfigStore";
export * from "./BucketClient";

import { GcsBucketConfig, GcpVolatileCredentials, GcpSpeechToTextConfig, GcpSyncResult, GcsListedObjectItem } from "./Types";
import { GeminiGcpConfigStore } from "./ConfigStore";
import { uploadGcsObjectBytes, listGcsBucketObjects, downloadGcsObjectText } from "./BucketClient";

/**
 * Google Cloud Platform (GCP) Module for Gemini
 * Configures Cloud Storage buckets, Speech-To-Text configurations,
 * and temporary/shared arena bucket operations to support the Gemini AI subsystem.
 */
export class GeminiGcpService {
  private static instance: GeminiGcpService;
  private configStore = new GeminiGcpConfigStore();
  private speechConfig: GcpSpeechToTextConfig | null = null;
  private lastSyncResult: GcpSyncResult | null = null;

  public static getInstance(): GeminiGcpService {
    if (!GeminiGcpService.instance) {
      GeminiGcpService.instance = new GeminiGcpService();
    }
    return GeminiGcpService.instance;
  }

  private constructor() {
    this.speechConfig = {
      encoding: "LINEAR16",
      sampleRateHertz: 16000,
      languageCode: "en-US",
      enableAutomaticPunctuation: true,
      model: "default"
    };
  }

  public getStorageConfig(): GcsBucketConfig {
    return this.configStore.getBucketConfig();
  }

  public getSpeechConfig(): GcpSpeechToTextConfig | null {
    return this.speechConfig;
  }

  public updateStorageConfig(config: Partial<GcsBucketConfig>): GcsBucketConfig {
    const updated = this.configStore.updateBucketConfig(config);
    console.log(
      `GCP Storage Config updated (${updated.enabled ? "ON" : "OFF"}) for gs://${updated.bucketName}/${updated.objectPrefix}`
    );
    return updated;
  }

  public setVolatileCredentials(creds: Partial<GcpVolatileCredentials>): void {
    this.configStore.setVolatileCredentials(creds);
  }

  public getVolatileCredentials(): GcpVolatileCredentials {
    return this.configStore.getVolatileCredentials();
  }

  public hasWriteCredentials(): boolean {
    return this.configStore.hasWriteCredentials();
  }

  public clearVolatileCredentials(): void {
    this.configStore.clearVolatileCredentials();
    this.lastSyncResult = null;
  }

  public resetAll(): void {
    this.configStore.resetToDefaults();
    this.lastSyncResult = null;
  }

  public getLastSyncResult(): GcpSyncResult | null {
    return this.lastSyncResult;
  }

  public async uploadObjectBytes(objectName: string, bytes: Uint8Array): Promise<GcpSyncResult> {
    const result = await uploadGcsObjectBytes(
      this.configStore.getBucketConfig(),
      this.configStore.getVolatileCredentials(),
      objectName,
      bytes
    );
    this.lastSyncResult = result;
    return result;
  }

  public async listArenaObjects(timeoutMs?: number): Promise<{ result: GcpSyncResult; items: GcsListedObjectItem[] }> {
    const outcome = await listGcsBucketObjects(
      this.configStore.getBucketConfig(),
      this.configStore.getVolatileCredentials(),
      timeoutMs
    );
    this.lastSyncResult = outcome.result;
    return outcome;
  }

  public async downloadObjectText(objectName: string, timeoutMs?: number): Promise<{ result: GcpSyncResult; text: string | null }> {
    const outcome = await downloadGcsObjectText(
      this.configStore.getBucketConfig(),
      this.configStore.getVolatileCredentials(),
      objectName,
      timeoutMs
    );
    this.lastSyncResult = outcome.result;
    return outcome;
  }

  public updateSpeechConfig(config: GcpSpeechToTextConfig) {
    this.speechConfig = config;
    console.log(`GCP Speech Config updated: ${config.languageCode} / ${config.sampleRateHertz}Hz`);
  }
}

export const GeminiGcp = GeminiGcpService.getInstance();
