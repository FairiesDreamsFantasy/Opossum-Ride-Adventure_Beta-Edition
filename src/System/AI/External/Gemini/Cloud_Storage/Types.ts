/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StoredArenaSummary } from "../Smart_Arenas/Types";
import { GcpSyncResult } from "../GCP/Types";

export interface CloudArenaSaveResult {
  sync: GcpSyncResult;
  predictableName: string;
  objectName: string;
}

export interface CloudArenaListResult {
  sync: GcpSyncResult;
  arenas: StoredArenaSummary[];
}
