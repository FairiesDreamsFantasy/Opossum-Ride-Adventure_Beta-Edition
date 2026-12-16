/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const VERY_HIGH_OPTICAL_BOUNDS = Object.freeze({
  MIN_SCALE: 1.5,
  MAX_SCALE: 3.0,
  TARGET_MIP_BIAS: -0.5,
} as const);

export function validateVeryHighScale(scaleFactor: number): number {
  if (!Number.isFinite(scaleFactor)) return 2.0;
  return Math.max(
    VERY_HIGH_OPTICAL_BOUNDS.MIN_SCALE,
    Math.min(VERY_HIGH_OPTICAL_BOUNDS.MAX_SCALE, scaleFactor)
  );
}
