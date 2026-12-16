/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SmartArenaConfig, StoredArenaSummary } from "../Smart_Arenas/Types";
import {
  buildPredictableArenaName,
  buildPredictableGcsObjectName,
  parseArenaIdFromPredictableName
} from "../Smart_Arenas/Naming";
import { GeminiGcp } from "../GCP";
import { CloudArenaSaveResult, CloudArenaListResult } from "./Types";
import { serializeArenaForCloud, deserializeArenaFromCloud } from "./Serializer";

export const GeminiCloudStorageClient = {
  async saveArena(arena: SmartArenaConfig): Promise<CloudArenaSaveResult> {
    const cfg = GeminiGcp.getStorageConfig();
    const { predictableName, bytes } = serializeArenaForCloud(arena);
    const objectName = buildPredictableGcsObjectName(cfg.objectPrefix, arena.id, arena.name);
    const sync = await GeminiGcp.uploadObjectBytes(objectName, bytes);
    return { sync, predictableName, objectName };
  },

  async listSharedArenas(timeoutMs?: number): Promise<CloudArenaListResult> {
    const { result, items } = await GeminiGcp.listArenaObjects(timeoutMs);
    const arenas: StoredArenaSummary[] = items.map((item) => {
      const baseFile = item.name.split("/").pop() || item.name;
      const cleanPredictable = baseFile.replace(/\.json$/i, "");
      const parsedId = parseArenaIdFromPredictableName(cleanPredictable) ?? 0;
      const readablePart = cleanPredictable.replace(/^OPA-Arena-\d+-?/i, "").replace(/-/g, " ").trim();
      return {
        arenaId: parsedId,
        predictableName: cleanPredictable,
        name: readablePart ? readablePart.replace(/\b\w/g, (c) => c.toUpperCase()) : buildPredictableArenaName(parsedId),
        theme: "Shared GCS Bucket Arena",
        levelCount: 3,
        createdAt: item.updated,
        source: "gcs_bucket",
        bytes: item.size,
        objectName: item.name,
        isAIGenerated: true
      };
    });

    arenas.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return { sync: result, arenas };
  },

  async loadArenaByObjectName(objectName: string, timeoutMs?: number): Promise<SmartArenaConfig | null> {
    const { result, text } = await GeminiGcp.downloadObjectText(objectName, timeoutMs);
    if (!result.ok || !text) return null;
    return deserializeArenaFromCloud(text);
  },

  async loadArenaById(arenaId: number, timeoutMs?: number): Promise<SmartArenaConfig | null> {
    const cfg = GeminiGcp.getStorageConfig();
    if (!cfg.enabled) return null;

    // 1. Check bucket listing for matching predictable prefix (handles slug differences cleanly)
    const listed = await this.listSharedArenas(timeoutMs);
    const match = listed.arenas.find((a) => a.arenaId === arenaId && a.objectName);
    if (match?.objectName) {
      return this.loadArenaByObjectName(match.objectName, timeoutMs);
    }
    if (listed.sync.statusCode === 404 || listed.sync.statusCode === 0) {
      return null;
    }

    // 2. Fallback direct predictable path probe when listing permission is restricted
    const fallbackObject = buildPredictableGcsObjectName(cfg.objectPrefix, arenaId);
    return this.loadArenaByObjectName(fallbackObject, timeoutMs);
  }
};
