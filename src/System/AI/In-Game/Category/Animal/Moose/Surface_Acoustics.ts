/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Lateral Moose Surface Physics & Hoofstep Acoustic Resolver.
 * Maps arena lane geometry (-1 left, 0 center, +1 right) to exact footing materials,
 * kinetic friction coefficients, stride damping, and aquatic footing state.
 */

export type MooseSurfaceAcoustic =
  | "slate"
  | "dirt"
  | "grass"
  | "stone"
  | "metal"
  | "mud"
  | "water"
  | "sand"
  | "gravel";

export interface ResolvedMooseLateralSurface {
  readonly surface: MooseSurfaceAcoustic;
  readonly kineticFrictionMu: number;
  readonly strideDamping: number;
  readonly isAquaticFooting: boolean;
}

const SURFACE_PHYSICS: Record<MooseSurfaceAcoustic, { mu: number; damping: number; aquatic: boolean }> = {
  slate: { mu: 0.72, damping: 1.0, aquatic: false },
  dirt: { mu: 0.64, damping: 0.96, aquatic: false },
  grass: { mu: 0.6, damping: 0.94, aquatic: false },
  stone: { mu: 0.76, damping: 1.0, aquatic: false },
  metal: { mu: 0.54, damping: 0.98, aquatic: false },
  mud: { mu: 0.44, damping: 0.84, aquatic: false },
  water: { mu: 0.36, damping: 0.74, aquatic: true },
  sand: { mu: 0.5, damping: 0.86, aquatic: false },
  gravel: { mu: 0.66, damping: 0.95, aquatic: false }
};

function makeResult(surface: MooseSurfaceAcoustic): ResolvedMooseLateralSurface {
  const spec = SURFACE_PHYSICS[surface];
  return {
    surface,
    kineticFrictionMu: spec.mu,
    strideDamping: spec.damping,
    isAquaticFooting: spec.aquatic
  };
}

export function resolveMooseLateralSurface(
  placeId: string,
  lane: number,
  _lateralDeltaFromLane: number = 0,
  levelName?: string
): ResolvedMooseLateralSurface {
  const combined = `${placeId || ""} ${levelName || ""}`.toLowerCase();
  const isCenter = Math.round(lane) === 0;

  if (
    combined.includes("lake") ||
    combined.includes("river") ||
    combined.includes("shore") ||
    combined.includes("pond") ||
    combined.includes("wetland") ||
    combined.includes("marsh") ||
    combined.includes("ocean")
  ) {
    return makeResult(isCenter ? "mud" : "water");
  }

  if (combined.includes("mine") || combined.includes("rail")) {
    return makeResult(isCenter ? "stone" : "metal");
  }

  if (combined.includes("quarry") || combined.includes("cave") || combined.includes("stone") || combined.includes("temple")) {
    return makeResult(isCenter ? "stone" : "gravel");
  }

  if (combined.includes("crop_field") || combined.includes("vegetable_field") || combined.includes("field")) {
    return makeResult(isCenter ? "slate" : "dirt");
  }

  if (combined.includes("forest") || combined.includes("orchard") || combined.includes("grove")) {
    return makeResult(isCenter ? "dirt" : "grass");
  }

  if (combined.includes("desert") || combined.includes("dune") || combined.includes("erg")) {
    return makeResult("sand");
  }

  return makeResult(isCenter ? "dirt" : "grass");
}
