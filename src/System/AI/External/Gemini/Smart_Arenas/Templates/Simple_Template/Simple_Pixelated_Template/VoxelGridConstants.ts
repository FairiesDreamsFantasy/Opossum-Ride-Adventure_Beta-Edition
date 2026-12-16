/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Deterministic texel-grid quantization constants and acoustic baselines
 * for low-overhead crisp pixelated arena archetypes.
 */
export const PIXELATED_GRID_PHYSICS = {
  texelGridUnitMeters: 0.25,
  quantizedColorDepthBits: 16,
  nearestNeighborSharpness: 1.0,
  steppedTurfFriction: 0.86,
  quantizedSandstoneFriction: 0.84
} as const;

export const PIXELATED_ACOUSTIC_BASELINES = {
  blockTurfMeadow: {
    reverbDecaySec: 0.44,
    helmholtzHz: 185,
    absorptionAlpha: 0.34,
    dopplerFactor: 0.98
  },
  quantizedSandstoneGrid: {
    reverbDecaySec: 0.88,
    helmholtzHz: 145,
    absorptionAlpha: 0.16,
    dopplerFactor: 0.97
  }
} as const;
