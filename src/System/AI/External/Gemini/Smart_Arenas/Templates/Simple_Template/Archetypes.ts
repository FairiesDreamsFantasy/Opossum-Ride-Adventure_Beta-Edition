/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArenaTemplateArchetype } from "../Types";

export const SIMPLE_TEMPLATES: ArenaTemplateArchetype[] = [
  {
    id: "smp_prairie_run",
    name: "Classic Prairie Switchgrass Run",
    category: "Simple_Template",
    themePhrase: "Standard Prairie Loam",
    surfaceType: "compacted prairie loam with lush switchgrass verges",
    acoustics: {
      reverbDecaySec: 0.50,
      helmholtzHz: 160,
      absorptionAlpha: 0.30,
      dopplerFactor: 0.98
    },
    visuals: {
      fogDensity: 0.015,
      skyColor: "#38BDF8",
      horizonColor: "#BAE6FD",
      scenery: ["prairie_fence", "hay_bale_stack", "wildflower_verge"],
      ambientLight: 0.90
    },
    locationHint: {
      placeName: "First Ride Prairie Run",
      region: "Central Grasslands",
      country: "Global Reserve",
      biome: "Appalachian Woodland",
      elevationMeters: 260,
      airDensityKgM3: 1.20,
      baseFriction: 0.85
    },
    narrativeSeed: "Open sunny meadow path with gentle curves, clear sightlines, and straightforward obstacles."
  },
  {
    id: "smp_forest_trail",
    name: "Quiet Pine Needle Hollow",
    category: "Simple_Template",
    themePhrase: "Soft Pine Mulch",
    surfaceType: "cushioned pine needles with sandy clay base",
    acoustics: {
      reverbDecaySec: 0.75,
      helmholtzHz: 135,
      absorptionAlpha: 0.38,
      dopplerFactor: 0.97
    },
    visuals: {
      fogDensity: 0.020,
      skyColor: "#1E293B",
      horizonColor: "#86EFAC",
      scenery: ["pine_tree_stand", "mossy_boulder", "fallen_log_hurdle"],
      ambientLight: 0.82
    },
    locationHint: {
      placeName: "Whispering Pine Basin",
      region: "Eastern Woodlands",
      country: "Global Reserve",
      biome: "Boreal Forest",
      elevationMeters: 380,
      airDensityKgM3: 1.18,
      baseFriction: 0.83
    },
    narrativeSeed: "Shaded pine forest trail with pleasant acoustic damping, fragrant needles, and predictable animal paths."
  }
];
