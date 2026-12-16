/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const VERY_LOW_OPTICAL_BOUNDS = Object.freeze({
  MIN_SCALE: 0.25,
  MAX_SCALE: 0.5,
  MAX_PIXEL_RATIO: 1.0,
  INTEGER_BLOCK_STEP: 2,
} as const);

export function validateVeryLowScale(scaleFactor: number): number {
  if (!Number.isFinite(scaleFactor)) return 0.35;
  return Math.max(
    VERY_LOW_OPTICAL_BOUNDS.MIN_SCALE,
    Math.min(VERY_LOW_OPTICAL_BOUNDS.MAX_SCALE, scaleFactor)
  );
}
