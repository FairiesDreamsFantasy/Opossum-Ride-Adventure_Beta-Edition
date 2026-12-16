/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArenaTemplateArchetype } from "../../Types";
import { PIXELATED_ACOUSTIC_BASELINES, PIXELATED_GRID_PHYSICS } from "./VoxelGridConstants";
import { PIXELATED_VISUAL_PALETTES } from "./PaletteAndLighting";

export const SIMPLE_PIXELATED_TEMPLATES: ArenaTemplateArchetype[] = [
  {
    id: "smp_px_emerald_meadow",
    name: "Crisp 16-Bit Pixel Emerald Meadow",
    category: "Simple_Pixelated_Template",
    themePhrase: "Quantized Pixel Grass Grid",
    surfaceType: "snapped checkerboard pixel-clover tiles on compacted loam (friction: 0.86)",
    acoustics: { ...PIXELATED_ACOUSTIC_BASELINES.blockTurfMeadow },
    visuals: {
      fogDensity: PIXELATED_VISUAL_PALETTES.emeraldPixelMeadow.fogDensity,
      skyColor: PIXELATED_VISUAL_PALETTES.emeraldPixelMeadow.skyColor,
      horizonColor: PIXELATED_VISUAL_PALETTES.emeraldPixelMeadow.horizonColor,
      scenery: [...PIXELATED_VISUAL_PALETTES.emeraldPixelMeadow.scenery],
      ambientLight: PIXELATED_VISUAL_PALETTES.emeraldPixelMeadow.ambientLight
    },
    locationHint: {
      placeName: "Pixel Tile Clover Plains",
      region: "Quantized Grid Basin",
      country: "Simple Retro Reserve",
      biome: "Appalachian Woodland",
      elevationMeters: 210,
      airDensityKgM3: 1.20,
      baseFriction: PIXELATED_GRID_PHYSICS.steppedTurfFriction
    },
    narrativeSeed:
      "Clean retro pixelated meadow constructed with crisp snapped tile edges, bright blocky clouds, unobstructed sightlines, and snappy chiptune-clear acoustics."
  },
  {
    id: "smp_px_sandstone_courtyard",
    name: "Quantized Pixel Sandstone Courtyard",
    category: "Simple_Pixelated_Template",
    themePhrase: "Stepped Voxel Flagstone Grid",
    surfaceType: "nearest-neighbor quantized ochre sandstone blocks with clean bevel joints (friction: 0.84)",
    acoustics: { ...PIXELATED_ACOUSTIC_BASELINES.quantizedSandstoneGrid },
    visuals: {
      fogDensity: PIXELATED_VISUAL_PALETTES.sandstonePixelCourtyard.fogDensity,
      skyColor: PIXELATED_VISUAL_PALETTES.sandstonePixelCourtyard.skyColor,
      horizonColor: PIXELATED_VISUAL_PALETTES.sandstonePixelCourtyard.horizonColor,
      scenery: [...PIXELATED_VISUAL_PALETTES.sandstonePixelCourtyard.scenery],
      ambientLight: PIXELATED_VISUAL_PALETTES.sandstonePixelCourtyard.ambientLight
    },
    locationHint: {
      placeName: "Voxel Sandstone Plaza",
      region: "Low-Poly Sun Plateau",
      country: "Simple Retro Reserve",
      biome: "Savannah Scrub",
      elevationMeters: 340,
      airDensityKgM3: 1.17,
      baseFriction: PIXELATED_GRID_PHYSICS.quantizedSandstoneFriction
    },
    narrativeSeed:
      "Geometric quantized sandstone terrace with sharp pixel horizon lines, minimal fog haze, predictable block obstacles, and crisp reflective footfalls."
  }
];
