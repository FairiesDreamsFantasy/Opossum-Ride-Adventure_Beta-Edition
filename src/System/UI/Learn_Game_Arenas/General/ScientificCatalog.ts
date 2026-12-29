/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Data-Driven Scientific Installed Arena Catalog
 * Aggregates all installed arenas from INITIAL_PLACES alongside live computed values from:
 * - CanonicalArenaRegistry (volume, surface area, absorption alpha, friction, wind, wildlife)
 * - RoomReverbAcoustics & WebAssembly Sabine RT60 solver + Helmholtz cavity resonance
 * - ProceduralSoundSystem reverb profile resolver & PlaceResolver BGM/ambience resolver
 * - Surface material acoustic resonance (SURFACE_PROFILES) & lateral Moose surface acoustics
 * - Moose Thermodynamics & Arid Exclusion + Monkey Biome Classifier
 */

import { INITIAL_PLACES, PlaceDefinition } from "../../../../Arena";
import {
  resolveCanonicalArena,
  computeArenaSabineRT60Wasm
} from "../../../../Arena/CanonicalArenaRegistry";
import { RoomReverbAcoustics } from "../../../Engine/Science/Acoustics";
import { PlaceResolver } from "../../../Engine/Resolver";
import { SURFACE_PROFILES, SoundService } from "../../../Sound";
import {
  resolveMooseLateralSurface,
  evaluateMooseHabitatThermodynamics,
  MooseSurfaceAcoustic
} from "../../../AI/In-Game/Category/Animal/Moose";
import { classifyMonkeyBiome } from "../../../AI/In-Game/Category/Animal/Monkey";
import {
  isMooseAllowedInPlace,
  isMonkeyAllowedInPlace
} from "../../../AI/In-Game/Moose_and_Monkeys_Not_Included_In_the_Garden";

export type ArenaTabCategory =
  | "gardens"
  | "orchards"
  | "farms_fields"
  | "wilderness"
  | "mines_quarry"
  | "temples_manor";

export type ReverbProbeKind = "clap" | "footstep" | "moose_hoof";

export interface ScientificArenaRecord {
  readonly id: string;
  readonly name: string;
  readonly tabCategory: ArenaTabCategory;
  readonly subFamilyLabel: string;
  readonly description: string;
  readonly longDescription: string;
  readonly accessibilityInfo: string;
  readonly surfaceType: string;
  readonly footstepSound: string;
  readonly ambientNoise: string;
  readonly colorBase: string;
  readonly tickFree: boolean;
  // Live Acoustics
  readonly reverbProfileKey: string;
  readonly reverbProfileLabel: string;
  readonly eyringRt60Seconds: number;
  readonly sabineWasmRt60Seconds: number;
  readonly volumeM3: number;
  readonly surfaceAreaM2: number;
  readonly meanAbsorptionAlpha: number;
  readonly recommendedWetness: number;
  readonly earlyDelayMs: readonly [number, number, number, number];
  readonly helmholtzHz: number;
  // Ambience & BGM
  readonly ambientType: string;
  readonly bgmCategory: string;
  readonly hasIntentionalBgmSilence: boolean;
  readonly bgmTrackLabel: string;
  // Terrain, Physics & Surface Resonance
  readonly kineticFrictionMu: number;
  readonly staticFrictionMu: number;
  readonly windResistanceFactor: number;
  readonly surfaceResonanceHz: number;
  readonly surfaceResonanceQ: number;
  readonly surfaceThudHz: number;
  readonly lateralMooseSurface: MooseSurfaceAcoustic;
  readonly lateralLaneSurfaces: readonly [MooseSurfaceAcoustic, MooseSurfaceAcoustic, MooseSurfaceAcoustic];
  // Ecology & Climate
  readonly ambientTempC: number;
  readonly allowMoose: boolean;
  readonly mooseExclusionReason: string | null;
  readonly hasAquaticRefuge: boolean;
  readonly aquaticBodyType: string;
  readonly allowMonkeys: boolean;
  readonly monkeyBiome: string;
  readonly allowFeralPigs: boolean;
  readonly baseFeralPigDensity: number;
  // Architectural extras
  readonly pathElevationFeet?: number;
  readonly lightingLevel?: number;
  readonly hasChainLinkBarriers?: boolean;
}

const REVERB_LABELS: Record<string, string> = {
  hallway: "Grand Hallway (High Ceiling)",
  cave: "Cavern / Subterranean Vault",
  mountains: "Alpine Ridge Echo",
  stone_corridor: "Stone Corridor Masonry",
  forest: "Forest Canopy Absorption",
  city: "Urban Stone Canyon",
  quarry: "Open Quarry Wall Slap",
  temple: "Temple Stone Chamber",
  stone_room: "Reflective Stone Room",
  generic: "Open Air Natural Field",
  arena: "Large Arena Enclosure",
  carpeted_hallway: "Carpeted Acoustic Hallway",
  hanger: "Vaulted Metal Hangar",
  alley: "Narrow Brick Alley",
  no_effect: "Dry Anechoic (No Reverb)"
};

const AMBIENT_LABELS: Record<string, string> = {
  cavern: "Subterranean Cavern Resonator",
  wilderness_cavern: "Wilderness Grotto & Drip Soundscape",
  desert_wind: "Arid Desert Wind & Sand Shear",
  grassland_wind: "Open Prairie & Grassland Wind",
  forest_canopy: "Forest Canopy Wind & Rustle",
  crop_rustle: "Crop & Vegetable Stalk Rustle",
  alpine_wind: "High-Altitude Alpine Gale",
  breeze: "Open-Air Garden Breeze",
  greenhouse: "Glasshouse Mist & Water Droplets",
  rural: "Rural Farm & Orchard Breeze",
  manor: "Quiet Manor Interior Air"
};

export function classifyArenaTabCategory(id: string): { tabCategory: ArenaTabCategory; subFamilyLabel: string } {
  const lower = id.toLowerCase();
  if (
    lower === "garden" ||
    lower === "zen_stone_garden" ||
    lower === "botanical_maze" ||
    lower === "butterfly_sanctuary" ||
    lower === "orchid_glasshouse" ||
    lower === "edible_berry_garden"
  ) {
    return { tabCategory: "gardens", subFamilyLabel: "Garden & Sanctuary" };
  }
  if (lower.includes("orchard") || lower.includes("grove")) {
    return { tabCategory: "orchards", subFamilyLabel: "The Grand Orchard" };
  }
  if (lower.includes("farm")) {
    return { tabCategory: "farms_fields", subFamilyLabel: "Pastoral Farm" };
  }
  if (lower.includes("crop") || lower.endsWith("_field") && !lower.includes("vegetable")) {
    const isVeg = [
      "carrot_field",
      "potato_field",
      "tomato_field",
      "cabbage_field",
      "onion_field",
      "broccoli_field",
      "squash_field",
      "spinach_field",
      "bell_pepper_field"
    ].includes(lower);
    return {
      tabCategory: "farms_fields",
      subFamilyLabel: isVeg ? "Vegetable Field" : "Grain & Crop Field"
    };
  }
  if (lower === "vegetable_field") {
    return { tabCategory: "farms_fields", subFamilyLabel: "Vegetable Field" };
  }
  if (lower.includes("mine") || lower === "quarry") {
    return {
      tabCategory: "mines_quarry",
      subFamilyLabel: lower.startsWith("simulated_")
        ? "Simulated Mine (Distinct Reverb)"
        : lower === "quarry"
        ? "Open-Pit Quarry"
        : "Subterranean Mine"
    };
  }
  if (
    lower.includes("temple") ||
    lower === "floor_foyer" ||
    lower === "stone_corridor" ||
    lower === "stone_room" ||
    lower === "city"
  ) {
    return {
      tabCategory: "temples_manor",
      subFamilyLabel: lower.includes("temple")
        ? "Sacred Temple"
        : lower === "city"
        ? "Metropolitan Alley"
        : "Manor & Stone Interior"
    };
  }
  if (lower.startsWith("desert")) return { tabCategory: "wilderness", subFamilyLabel: "Wilderness Desert" };
  if (lower.startsWith("forest")) return { tabCategory: "wilderness", subFamilyLabel: "Wilderness Forest" };
  if (lower.startsWith("plain")) return { tabCategory: "wilderness", subFamilyLabel: "Wilderness Plain" };
  if (lower.startsWith("mountains")) return { tabCategory: "wilderness", subFamilyLabel: "Wilderness Mountains" };
  if (lower.includes("cave")) return { tabCategory: "wilderness", subFamilyLabel: "Wilderness Cavern" };
  return { tabCategory: "wilderness", subFamilyLabel: "Wilderness" };
}

function resolveSurfaceProfileMatch(surfaceText: string): { freq: number; q: number; thudFreq: number } {
  const lower = (surfaceText || "").toLowerCase();
  for (const [key, profile] of Object.entries(SURFACE_PROFILES)) {
    if (key !== "default" && lower.includes(key)) {
      return { freq: profile.freq, q: profile.q, thudFreq: profile.thudFreq };
    }
  }
  return {
    freq: SURFACE_PROFILES.default.freq,
    q: SURFACE_PROFILES.default.q,
    thudFreq: SURFACE_PROFILES.default.thudFreq
  };
}

function resolveBgmDescription(id: string, bgmCategory: string): { hasIntentionalBgmSilence: boolean; bgmTrackLabel: string } {
  const lower = id.toLowerCase();
  if (lower === "floor_foyer" || lower.includes("foyer")) {
    return { hasIntentionalBgmSilence: true, bgmTrackLabel: "Silent by Design (Manor Foyer)" };
  }
  if (bgmCategory === "cave" || lower.includes("mountain") || lower.includes("mine")) {
    return { hasIntentionalBgmSilence: true, bgmTrackLabel: "Ambience-Only Acoustics (No BGM)" };
  }
  if (lower === "zen_stone_garden") return { hasIntentionalBgmSilence: false, bgmTrackLabel: "Zen Stone Garden" };
  if (lower === "botanical_maze") return { hasIntentionalBgmSilence: false, bgmTrackLabel: "Botanical Maze" };
  if (lower === "butterfly_sanctuary" || lower.includes("quarry") || lower.includes("desert")) {
    return { hasIntentionalBgmSilence: false, bgmTrackLabel: "Butterfly Sanctuary" };
  }
  if (lower === "orchid_glasshouse" || lower.includes("corridor") || lower.includes("room")) {
    return { hasIntentionalBgmSilence: false, bgmTrackLabel: "Orchid Glasshouse" };
  }
  if (lower === "edible_berry_garden" || bgmCategory === "farm" || lower.includes("farm") || lower.includes("city")) {
    return { hasIntentionalBgmSilence: false, bgmTrackLabel: "Edible Berry Garden" };
  }
  if (bgmCategory === "orchard" || lower.includes("orchard") || lower.includes("grove")) {
    return { hasIntentionalBgmSilence: false, bgmTrackLabel: "The Grand Orchard" };
  }
  if (lower.includes("forest") || lower.includes("plain")) {
    return { hasIntentionalBgmSilence: false, bgmTrackLabel: "When Babylon Falls" };
  }
  return { hasIntentionalBgmSilence: false, bgmTrackLabel: "Garden of Wisdom" };
}

function buildScientificArenaRecord(id: string, place: PlaceDefinition): ScientificArenaRecord {
  const { tabCategory, subFamilyLabel } = classifyArenaTabCategory(id);
  const canonical = resolveCanonicalArena(id);
  const acousticSpec = RoomReverbAcoustics.resolveArenaSpec(id);
  const sabineWasm = computeArenaSabineRT60Wasm(id);
  const helmholtzHz = RoomReverbAcoustics.helmholtzResonance(1.2, acousticSpec.volumeM3, 0.15, 20);
  const bgmProfile = PlaceResolver.getBGMProfile(id);
  const reverbProfileKey = SoundService.resolveReverbProfileKey(id);
  const surfaceMatch = resolveSurfaceProfileMatch(place.surfaceType);

  const leftSurface = resolveMooseLateralSurface(id, -1, -2.5).surface;
  const centerSurface = resolveMooseLateralSurface(id, 0, 0).surface;
  const rightSurface = resolveMooseLateralSurface(id, 1, 2.5).surface;

  const thermo = evaluateMooseHabitatThermodynamics(id, place.name);
  const allowMoose = isMooseAllowedInPlace(id, place.name);
  const allowMonkeys = isMonkeyAllowedInPlace(id, place.name);
  const monkeyBiome = classifyMonkeyBiome(id, place.name);
  const bgmInfo = resolveBgmDescription(id, bgmProfile.bgmCategory);

  return {
    id,
    name: place.name,
    tabCategory,
    subFamilyLabel,
    description: place.description,
    longDescription: place.longDescription || place.description,
    accessibilityInfo:
      place.accessibilityInfo ||
      `Ground footing: ${place.surfaceType}. Acoustic cue: ${place.footstepSound}. Ambience: ${place.ambientNoise}.`,
    surfaceType: place.surfaceType,
    footstepSound: place.footstepSound,
    ambientNoise: place.ambientNoise,
    colorBase: place.colorBase,
    tickFree: Boolean(place.tickFree),
    reverbProfileKey,
    reverbProfileLabel: REVERB_LABELS[reverbProfileKey] || reverbProfileKey,
    eyringRt60Seconds: acousticSpec.rt60Seconds,
    sabineWasmRt60Seconds: sabineWasm,
    volumeM3: acousticSpec.volumeM3,
    surfaceAreaM2: acousticSpec.surfaceAreaM2,
    meanAbsorptionAlpha: acousticSpec.meanAbsorptionAlpha,
    recommendedWetness: acousticSpec.recommendedWetness,
    earlyDelayMs: acousticSpec.earlyDelayMs,
    helmholtzHz,
    ambientType: AMBIENT_LABELS[bgmProfile.ambientType] || bgmProfile.ambientType,
    bgmCategory: bgmProfile.bgmCategory,
    hasIntentionalBgmSilence: bgmInfo.hasIntentionalBgmSilence,
    bgmTrackLabel: bgmInfo.bgmTrackLabel,
    kineticFrictionMu: canonical.physics.kineticFrictionMu,
    staticFrictionMu: canonical.physics.staticFrictionMu,
    windResistanceFactor: canonical.physics.windResistanceFactor,
    surfaceResonanceHz: surfaceMatch.freq,
    surfaceResonanceQ: surfaceMatch.q,
    surfaceThudHz: surfaceMatch.thudFreq,
    lateralMooseSurface: centerSurface,
    lateralLaneSurfaces: [leftSurface, centerSurface, rightSurface],
    ambientTempC: thermo.ambientTempC,
    allowMoose,
    mooseExclusionReason: allowMoose
      ? null
      : thermo.exclusionReason || "Excluded by sanctuary / interior arena rules",
    hasAquaticRefuge: thermo.hasAquaticRefuge,
    aquaticBodyType: thermo.aquaticBodyType,
    allowMonkeys,
    monkeyBiome,
    allowFeralPigs: canonical.wildlife.allowFeralPigs,
    baseFeralPigDensity: canonical.wildlife.baseFeralPigDensity,
    pathElevationFeet: place.pathElevation,
    lightingLevel: place.lightingLevel,
    hasChainLinkBarriers: place.hasChainLinkBarriers
  };
}

let cachedCatalog: readonly ScientificArenaRecord[] | null = null;

/**
 * Returns the complete live scientific catalog of all installed arenas in INITIAL_PLACES.
 */
export function getInstalledScientificArenas(): readonly ScientificArenaRecord[] {
  if (cachedCatalog) return cachedCatalog;
  cachedCatalog = Object.entries(INITIAL_PLACES).map(([id, place]) =>
    buildScientificArenaRecord(id, place)
  );
  return cachedCatalog;
}

export const ARENA_TAB_DEFINITIONS: ReadonlyArray<{
  id: ArenaTabCategory;
  label: string;
  panelId: string;
}> = [
  { id: "gardens", label: "Gardens", panelId: "Learn_Game_Arenas_Gardens_Panel" },
  { id: "orchards", label: "Orchards", panelId: "Learn_Game_Arenas_Orchards_Panel" },
  { id: "farms_fields", label: "Farms & Fields", panelId: "Learn_Game_Arenas_Farms_Fields_Panel" },
  { id: "wilderness", label: "Wilderness", panelId: "Learn_Game_Arenas_Wilderness_Panel" },
  { id: "mines_quarry", label: "Mines & Quarry", panelId: "Learn_Game_Arenas_Mines_Quarry_Panel" },
  { id: "temples_manor", label: "Temples & Manor", panelId: "Learn_Game_Arenas_Temples_Manor_Panel" }
];
