/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Moose Habitat Thermodynamics & Aquatic Thermoregulation Model.
 * Enforces authentic Alces alces climate exclusion for deserts, volcanic calderas,
 * and torrid arid biomes while modeling aquatic cooling, submerged macrophyte browsing,
 * and horse-fly evasion in cold lakes, rivers, oceans, and wetlands.
 */

export interface MooseHabitatThermodynamics {
  readonly placeId: string;
  readonly ambientTempC: number;
  readonly allowMoose: boolean;
  readonly exclusionReason: string | null;
  readonly thermalStressIndex: number; // 0..1
  readonly hasAquaticRefuge: boolean;
  readonly aquaticBodyType: string;
  readonly submergedMacrophyteDensity: number; // 0..1
  readonly horseFlyPressure: number; // 0..1
}

export interface AquaticThermoregulationDrive {
  readonly shouldSeekWater: boolean;
  readonly coolingRatePerSec: number;
  readonly submergedForagingActive: boolean;
  readonly horseFlyReliefFactor: number; // 0..1
}

const ARID_KEYWORDS = [
  "desert",
  "sahara",
  "dune",
  "obsidian_erg",
  "erg",
  "lava",
  "caldera",
  "volcan",
  "scorching",
  "arid",
  "mesa",
  "savannah_heat",
  "torrid"
];

const AQUATIC_KEYWORDS = [
  "lake",
  "river",
  "ocean",
  "shore",
  "pond",
  "stream",
  "wetland",
  "marsh",
  "bog",
  "swamp",
  "fjord"
];

export function isAridOrVolcanicPlace(placeId: string, levelName?: string): boolean {
  const combined = `${placeId || ""} ${levelName || ""}`.toLowerCase();
  return ARID_KEYWORDS.some((kw) => combined.includes(kw));
}

export function evaluateMooseHabitatThermodynamics(
  placeId: string,
  levelName?: string
): MooseHabitatThermodynamics {
  const id = (placeId || "garden").toLowerCase().trim();
  const combined = `${id} ${(levelName || "").toLowerCase()}`;

  if (combined.includes("lava") || combined.includes("caldera") || combined.includes("volcan")) {
    return {
      placeId: id,
      ambientTempC: 58,
      allowMoose: false,
      exclusionReason: "Extreme volcanic / lava heat is uninhabitable for moose (Alces alces).",
      thermalStressIndex: 1.0,
      hasAquaticRefuge: false,
      aquaticBodyType: "none",
      submergedMacrophyteDensity: 0,
      horseFlyPressure: 0
    };
  }

  if (isAridOrVolcanicPlace(id, levelName)) {
    return {
      placeId: id,
      ambientTempC: 41,
      allowMoose: false,
      exclusionReason: "Moose-Free Desert rule: arid, scorching climate exceeds Alces alces thermal tolerance.",
      thermalStressIndex: 0.94,
      hasAquaticRefuge: false,
      aquaticBodyType: "none",
      submergedMacrophyteDensity: 0,
      horseFlyPressure: 0.25
    };
  }

  const isAquatic = AQUATIC_KEYWORDS.some((kw) => combined.includes(kw));
  if (isAquatic) {
    const aquaticBodyType = combined.includes("ocean")
      ? "coastal inlet"
      : combined.includes("river")
      ? "cold river"
      : combined.includes("wetland") || combined.includes("marsh") || combined.includes("swamp") || combined.includes("bog")
      ? "boreal wetland"
      : "cold lake";
    return {
      placeId: id,
      ambientTempC: 15,
      allowMoose: true,
      exclusionReason: null,
      thermalStressIndex: 0.24,
      hasAquaticRefuge: true,
      aquaticBodyType,
      submergedMacrophyteDensity: 0.88,
      horseFlyPressure: 0.58
    };
  }

  if (combined.includes("mountain") || combined.includes("alpine")) {
    return {
      placeId: id,
      ambientTempC: 7,
      allowMoose: true,
      exclusionReason: null,
      thermalStressIndex: 0.08,
      hasAquaticRefuge: false,
      aquaticBodyType: "none",
      submergedMacrophyteDensity: 0.1,
      horseFlyPressure: 0.18
    };
  }

  if (combined.includes("cave") || combined.includes("mine")) {
    return {
      placeId: id,
      ambientTempC: 11,
      allowMoose: true,
      exclusionReason: null,
      thermalStressIndex: 0.1,
      hasAquaticRefuge: false,
      aquaticBodyType: "none",
      submergedMacrophyteDensity: 0,
      horseFlyPressure: 0.05
    };
  }

  if (combined.includes("forest") || combined.includes("orchard") || combined.includes("grove")) {
    return {
      placeId: id,
      ambientTempC: 14,
      allowMoose: true,
      exclusionReason: null,
      thermalStressIndex: 0.18,
      hasAquaticRefuge: false,
      aquaticBodyType: "none",
      submergedMacrophyteDensity: 0.15,
      horseFlyPressure: 0.42
    };
  }

  return {
    placeId: id,
    ambientTempC: 18,
    allowMoose: true,
    exclusionReason: null,
    thermalStressIndex: 0.22,
    hasAquaticRefuge: false,
    aquaticBodyType: "none",
    submergedMacrophyteDensity: 0.05,
    horseFlyPressure: 0.35
  };
}

export function evaluateAquaticThermoregulationDrive(
  habitat: MooseHabitatThermodynamics,
  bodyHeatLoad: number,
  aquaticAffinity: number
): AquaticThermoregulationDrive {
  const heat = Math.max(0, Math.min(1, Number.isFinite(bodyHeatLoad) ? bodyHeatLoad : 0.25));
  const affinity = Math.max(0, Math.min(1, Number.isFinite(aquaticAffinity) ? aquaticAffinity : 0.6));

  if (!habitat.hasAquaticRefuge) {
    return {
      shouldSeekWater: false,
      coolingRatePerSec: 0.045,
      submergedForagingActive: false,
      horseFlyReliefFactor: 0
    };
  }

  const seekScore = heat * 0.65 + habitat.horseFlyPressure * 0.25 + affinity * 0.25;
  const shouldSeekWater = seekScore >= 0.58;

  return {
    shouldSeekWater,
    coolingRatePerSec: shouldSeekWater ? 0.18 + affinity * 0.08 : 0.055,
    submergedForagingActive: shouldSeekWater && habitat.submergedMacrophyteDensity >= 0.5,
    horseFlyReliefFactor: shouldSeekWater ? 0.94 : 0.1
  };
}
