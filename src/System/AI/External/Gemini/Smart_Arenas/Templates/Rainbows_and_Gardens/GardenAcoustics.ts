/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Sabine reverberation and porous botanical substrate acoustic constants
 * for irrigated stone terraces, glass conservatories, and mossy clover pathways.
 */
export const GARDEN_ACOUSTIC_BASELINES = {
  terracedFlagstoneWithMoss: {
    reverbDecaySec: 0.72,
    helmholtzHz: 148,
    absorptionAlpha: 0.34,
    dopplerFactor: 0.98
  },
  botanicalConservatoryBrick: {
    reverbDecaySec: 1.15,
    helmholtzHz: 118,
    absorptionAlpha: 0.24,
    dopplerFactor: 0.97
  },
  sunshowerCloverLoam: {
    reverbDecaySec: 0.52,
    helmholtzHz: 172,
    absorptionAlpha: 0.46,
    dopplerFactor: 0.99
  }
} as const;

export const GARDEN_SUBSTRATE_FRICTION = {
  dampSlateAndRoseMulch: 0.87,
  glazedConservatoryBrick: 0.84,
  cushionCloverAndQuartzLoam: 0.90
} as const;
