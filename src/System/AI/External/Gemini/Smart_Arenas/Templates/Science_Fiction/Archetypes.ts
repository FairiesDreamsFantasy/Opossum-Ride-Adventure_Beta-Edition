/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArenaTemplateArchetype } from "../Types";

export const SCIENCE_FICTION_TEMPLATES: ArenaTemplateArchetype[] = [
  {
    id: "sci_crystal_cavern",
    name: "Piezoelectric Quartz Geode Hollow",
    category: "Science_Fiction",
    themePhrase: "Piezoelectric Quartz Sheets",
    surfaceType: "polished resonant piezoelectric quartz sheets with 0.82 friction",
    acoustics: {
      reverbDecaySec: 3.20,
      helmholtzHz: 45,
      absorptionAlpha: 0.05,
      dopplerFactor: 0.92
    },
    visuals: {
      fogDensity: 0.010,
      skyColor: "#130A2A",
      horizonColor: "#9333EA",
      scenery: ["amethyst_spire", "luminescent_mineral_vein", "levitating_shard"],
      ambientLight: 0.88
    },
    locationHint: {
      placeName: "Subterranean Geode Core",
      region: "Crystalline Rift",
      country: "Inner Core Sanctuary",
      biome: "Mountain Hollow",
      elevationMeters: -450,
      airDensityKgM3: 1.28,
      baseFriction: 0.82
    },
    narrativeSeed: "Vibrant bioluminescent quartz caverns with deep subterranean resonance, chime echoes, and glowing crystal matrices."
  },
  {
    id: "sci_sky_citadel",
    name: "Stratospheric Aerogel Cloud Citadel",
    category: "Science_Fiction",
    themePhrase: "Aerogel Anti-Gravity Causeway",
    surfaceType: "translucent aerogel tiles with nano-textured micro-groove grip",
    acoustics: {
      reverbDecaySec: 0.45,
      helmholtzHz: 210,
      absorptionAlpha: 0.15,
      dopplerFactor: 0.99
    },
    visuals: {
      fogDensity: 0.008,
      skyColor: "#0284C7",
      horizonColor: "#BAE6FD",
      scenery: ["aurora_flux_streamer", "orbital_solar_sail", "cloud_island_edge"],
      ambientLight: 0.98
    },
    locationHint: {
      placeName: "Apex Orbital Waystation",
      region: "Upper Mesosphere",
      country: "Sky Dominion",
      biome: "Alpine Ridge",
      elevationMeters: 4800,
      airDensityKgM3: 0.65,
      baseFriction: 0.92
    },
    narrativeSeed: "Floating aerogel tracks above the cloud cover with boundless horizon vistas, solar winds, and crisp thin atmosphere."
  }
];
