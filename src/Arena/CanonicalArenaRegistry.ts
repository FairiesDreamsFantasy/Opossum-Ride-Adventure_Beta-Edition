/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Canonical Arena Scientific Registry
 * Supplies unified arena physics (friction, wind resistance), wildlife density parameters,
 * and Sabine RT60 reverberation computation synchronized with RoomReverbAcoustics.
 */

import { RoomReverbAcoustics } from "../System/Engine/Science/Acoustics";

export interface CanonicalArenaPhysics {
  readonly kineticFrictionMu: number;
  readonly staticFrictionMu: number;
  readonly windResistanceFactor: number;
}

export interface CanonicalArenaWildlife {
  readonly allowFeralPigs: boolean;
  readonly baseFeralPigDensity: number;
}

export interface CanonicalArenaSpec {
  readonly id: string;
  readonly physics: CanonicalArenaPhysics;
  readonly wildlife: CanonicalArenaWildlife;
}

function classifyPhysics(id: string): CanonicalArenaPhysics {
  const lower = id.toLowerCase();
  if (lower.includes("ice") || lower.includes("glacier") || lower.includes("frozen")) {
    return { kineticFrictionMu: 0.14, staticFrictionMu: 0.22, windResistanceFactor: 1.25 };
  }
  if (lower.includes("lake") || lower.includes("river") || lower.includes("shore") || lower.includes("marsh") || lower.includes("swamp")) {
    return { kineticFrictionMu: 0.42, staticFrictionMu: 0.54, windResistanceFactor: 1.05 };
  }
  if (lower.includes("desert") || lower.includes("dune") || lower.includes("erg") || lower.includes("arid")) {
    return { kineticFrictionMu: 0.52, staticFrictionMu: 0.65, windResistanceFactor: 1.18 };
  }
  if (lower.includes("mine") || lower.includes("quarry") || lower.includes("cave") || lower.includes("stone") || lower.includes("temple") || lower.includes("foyer")) {
    return { kineticFrictionMu: 0.72, staticFrictionMu: 0.88, windResistanceFactor: lower.includes("quarry") ? 1.12 : 0.92 };
  }
  if (lower.includes("mountain") || lower.includes("alpine")) {
    return { kineticFrictionMu: 0.64, staticFrictionMu: 0.79, windResistanceFactor: 1.32 };
  }
  if (lower.includes("forest") || lower.includes("orchard") || lower.includes("grove")) {
    return { kineticFrictionMu: 0.62, staticFrictionMu: 0.76, windResistanceFactor: 0.86 };
  }
  if (lower.includes("farm") || lower.includes("field") || lower.includes("crop")) {
    return { kineticFrictionMu: 0.6, staticFrictionMu: 0.74, windResistanceFactor: 1.08 };
  }
  if (lower.includes("garden") || lower.includes("sanctuary") || lower.includes("maze") || lower.includes("glasshouse")) {
    return { kineticFrictionMu: 0.66, staticFrictionMu: 0.8, windResistanceFactor: 0.82 };
  }
  if (lower.includes("city")) {
    return { kineticFrictionMu: 0.78, staticFrictionMu: 0.94, windResistanceFactor: 0.96 };
  }
  return { kineticFrictionMu: 0.62, staticFrictionMu: 0.76, windResistanceFactor: 1.0 };
}

function classifyWildlife(id: string): CanonicalArenaWildlife {
  const lower = id.toLowerCase();
  const isInteriorOrSanctuary =
    lower === "garden" ||
    lower === "zen_stone_garden" ||
    lower === "botanical_maze" ||
    lower === "butterfly_sanctuary" ||
    lower === "orchid_glasshouse" ||
    lower === "edible_berry_garden" ||
    lower === "floor_foyer" ||
    lower === "stone_corridor" ||
    lower === "stone_room" ||
    lower.includes("temple") ||
    lower.includes("lava") ||
    lower.includes("caldera");

  if (isInteriorOrSanctuary) {
    return { allowFeralPigs: false, baseFeralPigDensity: 0 };
  }
  if (lower.includes("farm") || lower.includes("crop") || lower.includes("field") || lower.includes("orchard") || lower.includes("grove")) {
    return { allowFeralPigs: true, baseFeralPigDensity: 0.68 };
  }
  if (lower.includes("forest") || lower.includes("plain")) {
    return { allowFeralPigs: true, baseFeralPigDensity: 0.52 };
  }
  if (lower.includes("mountain") || lower.includes("quarry")) {
    return { allowFeralPigs: true, baseFeralPigDensity: 0.24 };
  }
  if (lower.includes("desert") || lower.includes("mine") || lower.includes("cave")) {
    return { allowFeralPigs: false, baseFeralPigDensity: 0 };
  }
  return { allowFeralPigs: true, baseFeralPigDensity: 0.3 };
}

export function resolveCanonicalArena(placeId: string): CanonicalArenaSpec {
  const id = (placeId || "garden").trim().toLowerCase();
  return {
    id,
    physics: classifyPhysics(id),
    wildlife: classifyWildlife(id)
  };
}

/**
 * Computes Sabine reverberation time RT60 = 0.161 * V / (S * alpha) in seconds.
 */
export function computeArenaSabineRT60Wasm(placeId: string): number {
  const spec = RoomReverbAcoustics.resolveArenaSpec(placeId || "garden");
  const volume = Math.max(1, spec.volumeM3);
  const absorptionArea = Math.max(0.5, spec.surfaceAreaM2 * Math.max(0.01, spec.meanAbsorptionAlpha));
  const rt60 = (0.161 * volume) / absorptionArea;
  return Number(Math.max(0.08, Math.min(12, rt60)).toFixed(3));
}
