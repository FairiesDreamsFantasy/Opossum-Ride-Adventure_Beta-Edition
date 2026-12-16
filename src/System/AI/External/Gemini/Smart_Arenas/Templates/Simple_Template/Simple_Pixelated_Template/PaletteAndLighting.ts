/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const PIXELATED_VISUAL_PALETTES = {
  emeraldPixelMeadow: {
    fogDensity: 0.010,
    skyColor: "#0EA5E9",
    horizonColor: "#A7F3D0",
    ambientLight: 0.94,
    scenery: [
      "stepped_voxel_oak_canopy",
      "pixel_grid_timber_fence",
      "block_clover_tuft"
    ]
  },
  sandstonePixelCourtyard: {
    fogDensity: 0.012,
    skyColor: "#1D4ED8",
    horizonColor: "#FDE68A",
    ambientLight: 0.96,
    scenery: [
      "quantized_sandstone_pillar",
      "pixel_sunlight_band",
      "terraced_brick_border"
    ]
  }
} as const;
