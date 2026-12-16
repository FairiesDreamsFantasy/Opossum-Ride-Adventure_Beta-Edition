/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const PREDICTABLE_ARENA_PREFIX = "OPA-Arena";

export function slugifyArenaSegment(input: string, maxLen: number = 36): string {
  const cleaned = String(input || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, maxLen)
    .replace(/-+$/g, "");
  return cleaned || "sector";
}

export function formatArenaSequenceId(arenaId: number): string {
  const safeId = Number.isFinite(arenaId) ? Math.max(0, Math.floor(arenaId)) : 0;
  return String(safeId).padStart(4, "0");
}

/**
 * Produces a deterministic, human-readable predictable arena name, e.g.:
 *   OPA-Arena-0001-basalt-coast
 */
export function buildPredictableArenaName(arenaId: number, arenaName?: string): string {
  const seq = formatArenaSequenceId(arenaId);
  if (!arenaName || !arenaName.trim()) {
    return `${PREDICTABLE_ARENA_PREFIX}-${seq}`;
  }
  const slug = slugifyArenaSegment(arenaName, 36);
  return `${PREDICTABLE_ARENA_PREFIX}-${seq}-${slug}`;
}

export function normalizeGcsObjectPrefix(prefix?: string): string {
  const raw = String(prefix || "arenas/").trim().replace(/^\/+/, "");
  if (!raw) return "arenas/";
  return raw.endsWith("/") ? raw : `${raw}/`;
}

/**
 * Produces a deterministic GCS object path under the configured prefix, e.g.:
 *   arenas/OPA-Arena-0001-basalt-coast.json
 */
export function buildPredictableGcsObjectName(prefix: string | undefined, arenaId: number, arenaName?: string): string {
  const cleanPrefix = normalizeGcsObjectPrefix(prefix);
  const predictable = buildPredictableArenaName(arenaId, arenaName);
  return `${cleanPrefix}${predictable}.json`;
}

/**
 * Extracts numeric arenaId from predictable names like "OPA-Arena-0001-basalt-coast".
 */
export function parseArenaIdFromPredictableName(name: string): number | null {
  const match = String(name || "").match(/OPA-Arena-(\d+)/i);
  if (!match) return null;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}
