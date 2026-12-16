/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArenaTemplateArchetype } from "../Types";

export const INSPIRATION_TEMPLATES: ArenaTemplateArchetype[] = [
  {
    id: "insp_causeway",
    name: "Giant's Causeway Basalt Colonnade",
    category: "Inspirations",
    themePhrase: "Hexagonal Volcanic Basalt",
    surfaceType: "interlocking hexagonal basalt slabs with 0.88 friction coefficient",
    acoustics: {
      reverbDecaySec: 1.85,
      helmholtzHz: 65,
      absorptionAlpha: 0.12,
      dopplerFactor: 0.96
    },
    visuals: {
      fogDensity: 0.025,
      skyColor: "#2B4162",
      horizonColor: "#729B79",
      scenery: ["basalt_pillar", "atlantic_sea_spray", "craggy_coastal_cliff"],
      ambientLight: 0.78
    },
    locationHint: {
      placeName: "Giant's Causeway Reserve",
      region: "Antrim Plateau",
      country: "Northern Ireland",
      biome: "Redwood Coast",
      elevationMeters: 45,
      airDensityKgM3: 1.22,
      baseFriction: 0.88
    },
    narrativeSeed: "Dramatic marine columnar basalt stepped cliffs with resonant acoustic reflections and brisk coastal winds."
  },
  {
    id: "insp_fuji",
    name: "Mount Fuji Volcanic Scree Ridge",
    category: "Inspirations",
    themePhrase: "High-Altitude Volcanic Andesite",
    surfaceType: "compacted porous andesite tephra scree with 0.74 friction coefficient",
    acoustics: {
      reverbDecaySec: 0.65,
      helmholtzHz: 180,
      absorptionAlpha: 0.38,
      dopplerFactor: 0.98
    },
    visuals: {
      fogDensity: 0.015,
      skyColor: "#1E3888",
      horizonColor: "#F5EE9E",
      scenery: ["snow_cap_glare", "torii_horizon_silhouette", "alpine_pumice_boulder"],
      ambientLight: 0.92
    },
    locationHint: {
      placeName: "Fuji Fifth Station Ascarp",
      region: "Honshu",
      country: "Japan",
      biome: "Alpine Ridge",
      elevationMeters: 2300,
      airDensityKgM3: 0.94,
      baseFriction: 0.74
    },
    narrativeSeed: "Crisp sub-alpine volcanic slopes with low atmospheric pressure, rarefied air density, and clear horizon view."
  },
  {
    id: "insp_yellowstone",
    name: "Yellowstone Hydrothermal Terraces",
    category: "Inspirations",
    themePhrase: "Thermal Travertine Springs",
    surfaceType: "sintered siliceous travertine terraces with mineral deposits",
    acoustics: {
      reverbDecaySec: 1.10,
      helmholtzHz: 95,
      absorptionAlpha: 0.24,
      dopplerFactor: 0.94
    },
    visuals: {
      fogDensity: 0.045,
      skyColor: "#D68C45",
      horizonColor: "#EE964B",
      scenery: ["steam_plume", "calcite_stair_terrace", "bison_meadow_horizon"],
      ambientLight: 0.85
    },
    locationHint: {
      placeName: "Mammoth Hot Springs Terrace",
      region: "Yellowstone Basin",
      country: "United States",
      biome: "Mountain Hollow",
      elevationMeters: 1900,
      airDensityKgM3: 1.01,
      baseFriction: 0.82
    },
    narrativeSeed: "Warm rising steam pillars and vibrant cyanobacterial thermal pools with damp acoustic reflections."
  }
];
