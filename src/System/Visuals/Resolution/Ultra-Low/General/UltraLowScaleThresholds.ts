/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const ULTRA_LOW_OPTICAL_BOUNDS = Object.freeze({
  MIN_SCALE: 0.1,
  MAX_SCALE: 0.3,
  MAX_PIXEL_RATIO: 0.75,
  INTEGER_BLOCK_STEP: 4,
} as const);

export function validateUltraLowScale(scaleFactor: number): number {
  if (!Number.isFinite(scaleFactor)) return ULTRA_LOW_OPTICAL_BOUNDS.MIN_SCALE;
  return Math.max(
    ULTRA_LOW_OPTICAL_BOUNDS.MIN_SCALE,
    Math.min(ULTRA_LOW_OPTICAL_BOUNDS.MAX_SCALE, scaleFactor)
  );
}
