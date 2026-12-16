/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArenaTemplateArchetype } from "../Types";

export const TRAVEL_TEMPLATES: ArenaTemplateArchetype[] = [
  {
    id: "trv_alpine_pass",
    name: "Grossglockner Alpine Switchback Highway",
    category: "Travel",
    themePhrase: "Alpine Panoramic Switchback",
    surfaceType: "high-elevation asphalt aggregate with granite gravel shoulders",
    acoustics: {
      reverbDecaySec: 0.70,
      helmholtzHz: 160,
      absorptionAlpha: 0.28,
      dopplerFactor: 0.96
    },
    visuals: {
      fogDensity: 0.016,
      skyColor: "#1D4ED8",
      horizonColor: "#E0F2FE",
      scenery: ["glacier_tongue_distant", "avalanche_timber_shed", "switchback_hairpin_barrier"],
      ambientLight: 0.95
    },
    locationHint: {
      placeName: "High Tauern Alpine Crest",
      region: "Carinthia / Salzburg",
      country: "Austria",
      biome: "Alpine Ridge",
      elevationMeters: 2504,
      airDensityKgM3: 0.92,
      baseFriction: 0.86
    },
    narrativeSeed: "Dramatic high alpine winding road with glacial panoramas, sharp hairpin bends, cool winds, and far-reaching acoustics."
  },
  {
    id: "trv_caravan_dunes",
    name: "Trans-Saharan Erg Silk Trade Route",
    category: "Travel",
    themePhrase: "Wind-Rippled Silicate Dunes",
    surfaceType: "compacted wind-rippled golden quartz dune crests (friction: 0.68)",
    acoustics: {
      reverbDecaySec: 0.35,
      helmholtzHz: 240,
      absorptionAlpha: 0.60,
      dopplerFactor: 0.99
    },
    visuals: {
      fogDensity: 0.022,
      skyColor: "#C2410C",
      horizonColor: "#FEF08A",
      scenery: ["oasis_date_palm_stand", "weathered_caravan_waystone", "shifting_dune_shadow"],
      ambientLight: 1.00
    },
    locationHint: {
      placeName: "Erg Chebbi Trade Gateway",
      region: "Drâa-Tafilalet",
      country: "Morocco",
      biome: "Savannah Scrub",
      elevationMeters: 620,
      airDensityKgM3: 1.15,
      baseFriction: 0.68
    },
    narrativeSeed: "Sweeping golden dune fields with brilliant sunlight, warm desert thermal breezes, and quiet sand-damped footsteps."
  }
];
