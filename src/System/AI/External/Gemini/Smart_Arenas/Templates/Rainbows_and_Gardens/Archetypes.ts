/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArenaTemplateArchetype } from "../Types";
import { RAINBOW_GARDEN_VISUAL_PROFILES } from "./PrismaticOptics";
import { GARDEN_ACOUSTIC_BASELINES, GARDEN_SUBSTRATE_FRICTION } from "./GardenAcoustics";

export const RAINBOWS_AND_GARDENS_TEMPLATES: ArenaTemplateArchetype[] = [
  {
    id: "rng_prismatic_rose_terrace",
    name: "Prismatic Waterfall & Heirloom Rose Terrace",
    category: "Rainbows_and_Gardens",
    themePhrase: "Sunshower Rainbow Botanical Terrace",
    surfaceType: "damp terraced limestone flagstones bordered by cedar rose mulch (friction: 0.87)",
    acoustics: { ...GARDEN_ACOUSTIC_BASELINES.terracedFlagstoneWithMoss },
    visuals: {
      fogDensity: RAINBOW_GARDEN_VISUAL_PROFILES.prismaticWaterfall.fogDensity,
      skyColor: RAINBOW_GARDEN_VISUAL_PROFILES.prismaticWaterfall.skyColor,
      horizonColor: RAINBOW_GARDEN_VISUAL_PROFILES.prismaticWaterfall.horizonColor,
      scenery: [...RAINBOW_GARDEN_VISUAL_PROFILES.prismaticWaterfall.scenery],
      ambientLight: RAINBOW_GARDEN_VISUAL_PROFILES.prismaticWaterfall.ambientLight
    },
    locationHint: {
      placeName: "Sunshower Waterfall Botanical Terraces",
      region: "Misty Cascade Valley",
      country: "Botanical Reserve",
      biome: "Subtropical Rainforest",
      elevationMeters: 310,
      airDensityKgM3: 1.19,
      baseFriction: GARDEN_SUBSTRATE_FRICTION.dampSlateAndRoseMulch
    },
    narrativeSeed:
      "Irrigated rose terraces framed by a 42-degree double rainbow suspended in cool cascade mist with warm sunlight and bright bird-song acoustics."
  },
  {
    id: "rng_conservatory_arcade",
    name: "Prismatic Glass Conservatory & Lavender Arcade",
    category: "Rainbows_and_Gardens",
    themePhrase: "Refracted Sunbeam Flower Arcade",
    surfaceType: "herringbone terracotta garden brick with mossy lime mortar joints (friction: 0.84)",
    acoustics: { ...GARDEN_ACOUSTIC_BASELINES.botanicalConservatoryBrick },
    visuals: {
      fogDensity: RAINBOW_GARDEN_VISUAL_PROFILES.conservatoryArcade.fogDensity,
      skyColor: RAINBOW_GARDEN_VISUAL_PROFILES.conservatoryArcade.skyColor,
      horizonColor: RAINBOW_GARDEN_VISUAL_PROFILES.conservatoryArcade.horizonColor,
      scenery: [...RAINBOW_GARDEN_VISUAL_PROFILES.conservatoryArcade.scenery],
      ambientLight: RAINBOW_GARDEN_VISUAL_PROFILES.conservatoryArcade.ambientLight
    },
    locationHint: {
      placeName: "Crystal Spectrum Conservatory Gardens",
      region: "Emerald Sun Basin",
      country: "Horticultural Sanctuary",
      biome: "Appalachian Woodland",
      elevationMeters: 215,
      airDensityKgM3: 1.20,
      baseFriction: GARDEN_SUBSTRATE_FRICTION.glazedConservatoryBrick
    },
    narrativeSeed:
      "Arched prismatic trellises casting crisp spectral bands across fragrant lavender rows, bubbling rainwater rills, and resonant garden brickwork."
  },
  {
    id: "rng_sunshower_clover_dell",
    name: "Iridescent Sunshower Clover & Iris Dell",
    category: "Rainbows_and_Gardens",
    themePhrase: "Post-Rain Rainbow Wildflower Meadow",
    surfaceType: "soft cushioned clover turf with smooth quartz stepping stones (friction: 0.90)",
    acoustics: { ...GARDEN_ACOUSTIC_BASELINES.sunshowerCloverLoam },
    visuals: {
      fogDensity: RAINBOW_GARDEN_VISUAL_PROFILES.sunshowerCloverDell.fogDensity,
      skyColor: RAINBOW_GARDEN_VISUAL_PROFILES.sunshowerCloverDell.skyColor,
      horizonColor: RAINBOW_GARDEN_VISUAL_PROFILES.sunshowerCloverDell.horizonColor,
      scenery: [...RAINBOW_GARDEN_VISUAL_PROFILES.sunshowerCloverDell.scenery],
      ambientLight: RAINBOW_GARDEN_VISUAL_PROFILES.sunshowerCloverDell.ambientLight
    },
    locationHint: {
      placeName: "Seven-Band Horizon Meadow",
      region: "Dewdrop Highlands",
      country: "Botanical Reserve",
      biome: "Redwood Coast",
      elevationMeters: 165,
      airDensityKgM3: 1.21,
      baseFriction: GARDEN_SUBSTRATE_FRICTION.cushionCloverAndQuartzLoam
    },
    narrativeSeed:
      "Breezy wildflower hollow glowing under a crisp afternoon rainbow with soft dew-kissed foliage, clear sightlines, and gentle acoustic warmth."
  }
];
