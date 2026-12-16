/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FeralPigManager, FeralPigEntity } from "../../../../../Characters/Pigs/Feral";
import { SmartArenaConfig, ArenaStorageSource } from "./Types";
import { buildPredictableArenaName } from "./Naming";

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

export interface SerializedArenaEnvelope {
  schemaVersion: 1;
  arenaId: number;
  predictableName: string;
  createdAt: string;
  checksum: string;
  arena: SmartArenaConfig;
}

/**
 * FNV-1a 32-bit checksum over UTF-8 bytes for compact corruption detection.
 */
export function computeFNV1aChecksum(bytes: Uint8Array): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i += 1) {
    hash ^= bytes[i];
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function sanitizeLevelForStorage(level: any, arenaId: number, idx: number) {
  const lvlId = typeof level?.id === "number" ? level.id : arenaId * 3 + idx + 1;
  const rawPid = typeof level?.placeId === "string" && level.placeId.trim() ? level.placeId.trim() : `ai_gen_sector_${lvlId}`;
  const normalizedPid = rawPid.toLowerCase().startsWith("ai_gen_")
    ? rawPid
    : `ai_gen_${rawPid.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || `sector_${lvlId}`}`;

  const visuals = level?.visuals || {};
  return {
    id: lvlId,
    name: typeof level?.name === "string" && level.name.trim() ? level.name.trim() : `Sector ${idx + 1}`,
    placeId: normalizedPid,
    theme: typeof level?.theme === "string" ? level.theme : "Serene",
    surfaceType: typeof level?.surfaceType === "string" && level.surfaceType.trim() ? level.surfaceType : "compacted mineral trail",
    gravity: typeof level?.gravity === "number" ? level.gravity : 0.98,
    windSpeed: typeof level?.windSpeed === "number" ? level.windSpeed : 2.5,
    mooseDensity: typeof level?.mooseDensity === "number" ? level.mooseDensity : 0.4,
    monkeyAggression: typeof level?.monkeyAggression === "number" ? level.monkeyAggression : 0.3,
    feralPigDensity: typeof level?.feralPigDensity === "number" ? level.feralPigDensity : 0.4,
    longDescription: typeof level?.longDescription === "string" ? level.longDescription : undefined,
    acoustics: level?.acoustics && typeof level.acoustics === "object" ? { ...level.acoustics } : undefined,
    visuals: {
      fogDensity: typeof visuals.fogDensity === "number" ? visuals.fogDensity : 0.025,
      skyColor: typeof visuals.skyColor === "string" ? visuals.skyColor : "#1E3A8A",
      horizonColor: typeof visuals.horizonColor === "string" ? visuals.horizonColor : undefined,
      scenery: Array.isArray(visuals.scenery) ? visuals.scenery.slice(0, 8).map(String) : ["terrain_ridge"],
      ambientLight: typeof visuals.ambientLight === "number" ? visuals.ambientLight : 0.85,
      isGeminiSky: visuals.isGeminiSky !== undefined ? Boolean(visuals.isGeminiSky) : true,
      timeOfDayLabel: visuals.timeOfDayLabel,
      rayleighFactor: typeof visuals.rayleighFactor === "number" ? visuals.rayleighFactor : undefined,
      celestialBodies: Array.isArray(visuals.celestialBodies) ? visuals.celestialBodies.slice(0, 6).map(String) : undefined,
      cloudDensity: typeof visuals.cloudDensity === "number" ? visuals.cloudDensity : undefined
    }
  };
}

/**
 * Strips runtime-heavy pig entity graphs & any accidental credential fields,
 * keeping only clean deterministic arena data for low-RAM or GCS storage.
 */
export function sanitizeArenaForPersistence(arena: SmartArenaConfig): SmartArenaConfig {
  const safeId = Number.isFinite(arena.id) ? Math.max(0, Math.floor(arena.id)) : 0;
  const cleanName = typeof arena.name === "string" && arena.name.trim() ? arena.name.trim() : `Arena ${safeId}`;
  const predictableName = arena.predictableName || buildPredictableArenaName(safeId, cleanName);

  return {
    id: safeId,
    name: cleanName,
    predictableName,
    theme: typeof arena.theme === "string" ? arena.theme : "Dynamic Sanctuary",
    isAIGenerated: arena.isAIGenerated ?? true,
    generatedAt: arena.generatedAt || new Date().toISOString(),
    realWorldBlueprint: arena.realWorldBlueprint
      ? {
          placeName: arena.realWorldBlueprint.placeName,
          region: arena.realWorldBlueprint.region,
          country: arena.realWorldBlueprint.country,
          biome: arena.realWorldBlueprint.biome,
          coordinates: arena.realWorldBlueprint.coordinates,
          elevationProfile: Array.isArray(arena.realWorldBlueprint.elevationProfile)
            ? arena.realWorldBlueprint.elevationProfile.slice(0, 48)
            : [],
          streetViewVector: arena.realWorldBlueprint.streetViewVector,
          acoustics: arena.realWorldBlueprint.acoustics,
          environmentalPhysics: arena.realWorldBlueprint.environmentalPhysics
        }
      : undefined,
    levels: Array.isArray(arena.levels)
      ? arena.levels.slice(0, 6).map((lvl, idx) => sanitizeLevelForStorage(lvl, safeId, idx))
      : [],
    hotspots: Array.isArray(arena.hotspots)
      ? arena.hotspots.slice(0, 12).map((h) => ({
          x: Number(h?.x) || 0,
          y: Number(h?.y) || 0,
          type: typeof h?.type === "string" ? h.type : "bonus"
        }))
      : []
  };
}

export function hydrateLoadedArena(
  arena: SmartArenaConfig,
  source: ArenaStorageSource
): SmartArenaConfig {
  const safeId = Number.isFinite(arena.id) ? Math.max(0, Math.floor(arena.id)) : 0;
  const predictableName = arena.predictableName || buildPredictableArenaName(safeId, arena.name);

  return {
    ...arena,
    id: safeId,
    predictableName,
    storageSource: source,
    isAIGenerated: arena.isAIGenerated ?? true,
    levels: (arena.levels || []).map((lvl, idx) => {
      const lvlId = typeof lvl.id === "number" ? lvl.id : safeId * 3 + idx + 1;
      const density = typeof lvl.feralPigDensity === "number" ? lvl.feralPigDensity : 0.4;
      const existingPigs = Array.isArray(lvl.feralPigs) && lvl.feralPigs.length > 0 ? lvl.feralPigs : null;
      let feralPigs: FeralPigEntity[];

      if (existingPigs) {
        feralPigs = existingPigs;
      } else {
        const pigCount = Math.max(1, Math.round(density * 5));
        feralPigs = [];
        for (let p = 0; p < pigCount; p += 1) {
          const seed = lvlId * 500 + p * 31;
          const gender = p % 2 === 0 ? "Boar" : "Sow";
          const x = 250 + p * 400;
          feralPigs.push(FeralPigManager.spawnFeralPig(seed, gender, "trail", x, 0));
        }
      }

      return {
        ...lvl,
        id: lvlId,
        visuals: {
          ...lvl.visuals,
          isGeminiSky: lvl.visuals?.isGeminiSky ?? Boolean(arena.isAIGenerated ?? true)
        },
        feralPigDensity: density,
        feralPigs
      };
    })
  };
}

export function encodeArenaToEnvelopeBytes(arena: SmartArenaConfig): {
  envelope: SerializedArenaEnvelope;
  bytes: Uint8Array;
} {
  const sanitized = sanitizeArenaForPersistence(arena);
  const payloadBytes = textEncoder.encode(JSON.stringify(sanitized));
  const checksum = computeFNV1aChecksum(payloadBytes);
  const envelope: SerializedArenaEnvelope = {
    schemaVersion: 1,
    arenaId: sanitized.id,
    predictableName: sanitized.predictableName || buildPredictableArenaName(sanitized.id, sanitized.name),
    createdAt: sanitized.generatedAt || new Date().toISOString(),
    checksum,
    arena: sanitized
  };
  const bytes = textEncoder.encode(JSON.stringify(envelope));
  return { envelope, bytes };
}

export function decodeArenaFromEnvelope(
  raw: Uint8Array | string | SerializedArenaEnvelope,
  source: ArenaStorageSource
): SmartArenaConfig | null {
  try {
    let parsed: any;
    if (raw instanceof Uint8Array) {
      parsed = JSON.parse(textDecoder.decode(raw));
    } else if (typeof raw === "string") {
      parsed = JSON.parse(raw);
    } else {
      parsed = raw;
    }

    if (!parsed || typeof parsed !== "object") return null;

    // Handle either SerializedArenaEnvelope or direct SmartArenaConfig JSON
    const arenaCandidate: SmartArenaConfig | null =
      parsed.arena && Array.isArray(parsed.arena.levels)
        ? parsed.arena
        : Array.isArray(parsed.levels)
        ? parsed
        : null;

    if (!arenaCandidate || typeof arenaCandidate.name !== "string" || arenaCandidate.levels.length === 0) {
      return null;
    }

    if (parsed.checksum && parsed.arena) {
      const checkBytes = textEncoder.encode(JSON.stringify(parsed.arena));
      const actual = computeFNV1aChecksum(checkBytes);
      if (actual !== parsed.checksum) {
        console.warn(`[ArenaSerializer] Checksum mismatch for ${parsed.predictableName || arenaCandidate.name}.`);
        return null;
      }
    }

    return hydrateLoadedArena(arenaCandidate, source);
  } catch {
    return null;
  }
}
