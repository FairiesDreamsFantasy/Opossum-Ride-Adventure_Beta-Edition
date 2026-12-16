/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArenaTemplateArchetype } from "../Types";

export const IDREN_FRIENDLY_TEMPLATES: ArenaTemplateArchetype[] = [
  {
    id: "idr_storybook_clover",
    name: "Storybook Clover & Buttercup Glade",
    category: "Idren-Friendly_Inspired",
    themePhrase: "Wholesome Four-Leaf Clover Meadow",
    surfaceType: "cushioned soft clover turf and sweet rye grass (friction: 0.90)",
    acoustics: {
      reverbDecaySec: 0.45,
      helmholtzHz: 175,
      absorptionAlpha: 0.45,
      dopplerFactor: 0.98
    },
    visuals: {
      fogDensity: 0.010,
      skyColor: "#0284C7",
      horizonColor: "#FEF08A",
      scenery: ["giant_buttercup_stem", "wooden_ladybug_archway", "storybook_toadstool_stool"],
      ambientLight: 0.96
    },
    locationHint: {
      placeName: "Sunny Clover Sanctuary",
      region: "Idren Storybook Vale",
      country: "Wholesome Realm",
      biome: "Boreal Forest",
      elevationMeters: 180,
      airDensityKgM3: 1.21,
      baseFriction: 0.90
    },
    narrativeSeed: "Gentle rolling clover hills with smiling sunflower groves, songbird melodies, and a joyful peaceful atmosphere."
  },
  {
    id: "idr_honeycomb_orchard",
    name: "Honeycomb & Wildflower Orchard",
    category: "Idren-Friendly_Inspired",
    themePhrase: "Bumblebee Honeycomb Orchard",
    surfaceType: "crushed fragrant pecan shell mulch with clover verges",
    acoustics: {
      reverbDecaySec: 0.60,
      helmholtzHz: 155,
      absorptionAlpha: 0.40,
      dopplerFactor: 0.97
    },
    visuals: {
      fogDensity: 0.014,
      skyColor: "#0369A1",
      horizonColor: "#FDE047",
      scenery: ["blossoming_apple_bough", "wooden_beehive_skep", "stone_stepping_creek"],
      ambientLight: 0.92
    },
    locationHint: {
      placeName: "Apple Blossom Orchard Glade",
      region: "Sweet Honeycomb Valley",
      country: "Peaceful Meadowlands",
      biome: "Appalachian Woodland",
      elevationMeters: 220,
      airDensityKgM3: 1.19,
      baseFriction: 0.87
    },
    narrativeSeed: "Sun-dappled fruit orchard with honeyed breezes, gentle humming pollinators, and soft ground for peaceful journeys."
  }
];
