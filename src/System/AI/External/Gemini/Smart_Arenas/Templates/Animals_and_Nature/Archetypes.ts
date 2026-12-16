/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArenaTemplateArchetype } from "../Types";

export const ANIMALS_AND_NATURE_TEMPLATES: ArenaTemplateArchetype[] = [
  {
    id: "nat_redwood",
    name: "Redwood Monarch Old-Growth Trail",
    category: "Animals_and_Nature",
    themePhrase: "Sequoia Duft & Loam",
    surfaceType: "damp aromatic sequoia needles and porous cedar loam (friction: 0.86)",
    acoustics: {
      reverbDecaySec: 0.95,
      helmholtzHz: 120,
      absorptionAlpha: 0.42,
      dopplerFactor: 0.97
    },
    visuals: {
      fogDensity: 0.032,
      skyColor: "#1B4332",
      horizonColor: "#52B788",
      scenery: ["colossal_sequoia_trunk", "sword_fern_cluster", "canopy_sunbeam_shaft"],
      ambientLight: 0.74
    },
    locationHint: {
      placeName: "Mill Creek Primeval Grove",
      region: "Northern Pacific Coast",
      country: "United States",
      biome: "Redwood Coast",
      elevationMeters: 140,
      airDensityKgM3: 1.20,
      baseFriction: 0.86
    },
    narrativeSeed: "Towering ancient redwoods with filtered emerald sunlight, dense moisture-laden air, and quiet soft footfalls."
  },
  {
    id: "nat_marsh",
    name: "Cypress Bayou Wetland Boardwalk",
    category: "Animals_and_Nature",
    themePhrase: "Subtropical Cypress Marsh",
    surfaceType: "seasoned cypress timber boardwalk over tranquil dark water",
    acoustics: {
      reverbDecaySec: 0.55,
      helmholtzHz: 210,
      absorptionAlpha: 0.35,
      dopplerFactor: 0.99
    },
    visuals: {
      fogDensity: 0.050,
      skyColor: "#283618",
      horizonColor: "#DDA15E",
      scenery: ["spanish_moss_drape", "cypress_knee_cluster", "floating_water_lily"],
      ambientLight: 0.80
    },
    locationHint: {
      placeName: "Atchafalaya Basin Glade",
      region: "Gulf Watershed",
      country: "United States",
      biome: "Wetland Marsh",
      elevationMeters: 6,
      airDensityKgM3: 1.24,
      baseFriction: 0.80
    },
    narrativeSeed: "Lush wetland waterways with hanging Spanish moss, damp air, and rich bird and amphibian biodiversity."
  }
];
