/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * IEEE 754 Numerical Stability & Bounds Guard for the System Accessibility Engine.
 * Eliminates NaN/Infinity propagation, subnormal arithmetic stalls, division-by-zero traps,
 * and non-monotonic timing drift across audio, optics, and speech pipelines.
 */
export class NumericalStabilityGuard {
  /** Threshold below which IEEE 754 values risk subnormal slowdown during recursive DSP loops. */
  public static readonly DENORMAL_THRESHOLD = 1e-18;

  public static sanitizeFinite(value: number, fallback: number = 0): number {
    return Number.isFinite(value) ? value : fallback;
  }

  public static clampFinite(value: number, min: number, max: number, fallback: number = min): number {
    const safeMin = Number.isFinite(min) ? min : 0;
    const safeMax = Number.isFinite(max) ? Math.max(safeMin, max) : safeMin;
    if (!Number.isFinite(value)) {
      return Math.max(safeMin, Math.min(safeMax, fallback));
    }
    return Math.max(safeMin, Math.min(safeMax, value));
  }

  public static clampUnit(value: number, fallback: number = 0): number {
    return this.clampFinite(value, 0, 1, fallback);
  }

  public static clampSignedUnit(value: number, fallback: number = 0): number {
    return this.clampFinite(value, -1, 1, fallback);
  }

  public static clampRgbChannel(channel: number): number {
    return this.clampFinite(channel, 0, 255, 0);
  }

  public static flushDenormal(value: number): number {
    if (!Number.isFinite(value) || Math.abs(value) < this.DENORMAL_THRESHOLD) {
      return 0;
    }
    return value;
  }

  /**
   * Guarded division preventing zero-denominator singularity and ±Infinity propagation.
   */
  public static safeDivide(
    numerator: number,
    denominator: number,
    fallback: number = 0,
    epsilon: number = 1e-12
  ): number {
    if (!Number.isFinite(numerator) || !Number.isFinite(denominator)) {
      return fallback;
    }
    if (Math.abs(denominator) <= Math.max(1e-30, Math.abs(epsilon))) {
      return fallback;
    }
    const result = numerator / denominator;
    return Number.isFinite(result) ? result : fallback;
  }

  /**
   * Enforces non-decreasing monotonic timestamps (ms) across clock jitter or frame resets.
   */
  public static guardMonotonicTimestampMs(currentMs: number, previousMs: number): number {
    const prev = Number.isFinite(previousMs) ? previousMs : 0;
    if (!Number.isFinite(currentMs)) {
      return prev;
    }
    return currentMs < prev ? prev : currentMs;
  }
}
