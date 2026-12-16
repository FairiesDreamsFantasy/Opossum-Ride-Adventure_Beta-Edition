/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const ULTRA_HIGH_OPTICAL_BOUNDS = Object.freeze({
  MIN_SCALE: 2.0,
  MAX_SCALE: 6.0,
  TARGET_MIP_BIAS: -1.0,
} as const);

export function validateUltraHighScale(scaleFactor: number): number {
  if (!Number.isFinite(scaleFactor)) return 4.0;
  return Math.max(
    ULTRA_HIGH_OPTICAL_BOUNDS.MIN_SCALE,
    Math.min(ULTRA_HIGH_OPTICAL_BOUNDS.MAX_SCALE, scaleFactor)
  );
}
