/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SmartLevelConfig } from "../Smart_Levels";
import { RealWorldArenaBlueprint } from "../Maps";

export type ArenaStorageSource = "ram_disk" | "local_storage" | "gcs_bucket";

export interface ArenaGenerationMeta {
  phase:
    | "gcs_probe"
    | "connecting"
    | "waiting"
    | "streaming"
    | "retrying"
    | "parsing"
    | "complete"
    | "error";
  elapsedMs: number;
  charsReceived: number;
  activeModel: string;
  attempt: number;
  maxAttempts: number;
  detail?: string;
}

export interface SmartArenaConfig {
  id: number;
  name: string;
  predictableName?: string;
  theme: string;
  isAIGenerated?: boolean;
  generatedAt?: string;
  storageSource?: ArenaStorageSource;
  realWorldBlueprint?: RealWorldArenaBlueprint;
  levels: SmartLevelConfig[];
  hotspots: { x: number; y: number; type: string }[];
}

export interface StoredArenaSummary {
  arenaId: number;
  predictableName: string;
  name: string;
  theme: string;
  levelCount: number;
  createdAt: string;
  source: ArenaStorageSource;
  bytes: number;
  objectName?: string;
  isAIGenerated: boolean;
}
