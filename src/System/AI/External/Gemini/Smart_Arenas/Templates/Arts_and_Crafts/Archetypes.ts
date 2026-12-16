/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArenaTemplateArchetype } from "../Types";

export const ARTS_AND_CRAFTS_TEMPLATES: ArenaTemplateArchetype[] = [
  {
    id: "art_quilted_meadow",
    name: "Hand-Quilted Calico Prairie Lane",
    category: "Arts_and_Crafts",
    themePhrase: "Hand-Stitched Calico Quilting",
    surfaceType: "woven calico patchwork with wool batting backing (friction: 0.88)",
    acoustics: {
      reverbDecaySec: 0.40,
      helmholtzHz: 190,
      absorptionAlpha: 0.55,
      dopplerFactor: 0.98
    },
    visuals: {
      fogDensity: 0.012,
      skyColor: "#7C2D12",
      horizonColor: "#FED7AA",
      scenery: ["wooden_button_flower", "spool_fencepost", "embroidery_stitched_cloud"],
      ambientLight: 0.88
    },
    locationHint: {
      placeName: "Artisan Heritage Quilt Vale",
      region: "Craft Guild Hollow",
      country: "Crafted Sanctuary",
      biome: "Appalachian Woodland",
      elevationMeters: 420,
      airDensityKgM3: 1.18,
      baseFriction: 0.88
    },
    narrativeSeed: "Warm folk-art landscape composed of sewn calico patterns, wooden spools, yarn fences, and muffled acoustic footfalls."
  },
  {
    id: "art_pottery_terrace",
    name: "Glazed Terracotta Mosaic Terrace",
    category: "Arts_and_Crafts",
    themePhrase: "Glazed Terracotta Mosaic",
    surfaceType: "matte-fired terracotta tiles with ceramic mosaic inlays",
    acoustics: {
      reverbDecaySec: 1.25,
      helmholtzHz: 130,
      absorptionAlpha: 0.14,
      dopplerFactor: 0.96
    },
    visuals: {
      fogDensity: 0.015,
      skyColor: "#9A3412",
      horizonColor: "#FDE68A",
      scenery: ["earthenware_pottery_urn", "olive_leaf_garland", "sunbaked_adobe_arch"],
      ambientLight: 0.94
    },
    locationHint: {
      placeName: "Potter's Ridge Terraces",
      region: "Mediterranean Sun Basin",
      country: "Artisan Province",
      biome: "Savannah Scrub",
      elevationMeters: 280,
      airDensityKgM3: 1.16,
      baseFriction: 0.84
    },
    narrativeSeed: "Terraced Mediterranean hills paved with geometric terracotta mosaics, earthenware urns, and crisp clacking acoustics."
  }
];
