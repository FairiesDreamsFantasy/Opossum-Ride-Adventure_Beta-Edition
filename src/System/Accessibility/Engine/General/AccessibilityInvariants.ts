/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { AccessibilityEngineConfigModel } from "./index";

export interface AccessibilityInvariantReport {
  readonly isValid: boolean;
  readonly violations: readonly string[];
  readonly nyquistLimitHz: number;
  readonly isFrequencyWithinHumanBounds: boolean;
  readonly contrastSpanRatio: number;
}

/**
 * Runtime mathematical invariant verifier for AccessibilityEngineConfigModel.
 * Ensures Nyquist limits, WCAG contrast monotonicity, and spatial angular bounds hold without exceptions.
 */
export class AccessibilityInvariants {
  /**
   * Validates all numerical invariants on an accessibility configuration object.
   */
  public static validateConfig(config: AccessibilityEngineConfigModel): AccessibilityInvariantReport {
    const violations: string[] = [];

    if (
      !Number.isFinite(config.wcagAAMinimumContrastRatio) ||
      !Number.isFinite(config.wcagAAALargeContrastRatio)
    ) {
      violations.push("Contrast ratios must be finite IEEE 754 numbers.");
    } else {
      if (config.wcagAAMinimumContrastRatio < 1.0 || config.wcagAAMinimumContrastRatio > 21.0) {
        violations.push("wcagAAMinimumContrastRatio must fall within [1, 21].");
      }
      if (config.wcagAAALargeContrastRatio < 1.0 || config.wcagAAALargeContrastRatio > 21.0) {
        violations.push("wcagAAALargeContrastRatio must fall within [1, 21].");
      }
      if (config.wcagAAMinimumContrastRatio > config.wcagAAALargeContrastRatio) {
        violations.push("Monotonicity violation: wcagAAMinimumContrastRatio exceeds wcagAAALargeContrastRatio.");
      }
    }

    if (
      !Number.isFinite(config.spatialAudioChannelWidthDeg) ||
      config.spatialAudioChannelWidthDeg <= 0 ||
      config.spatialAudioChannelWidthDeg > 360
    ) {
      violations.push("spatialAudioChannelWidthDeg must fall within (0, 360].");
    }

    const { min, max } = config.frequencyRangeHz;
    if (!Number.isFinite(min) || !Number.isFinite(max) || min <= 0 || min >= max) {
      violations.push("frequencyRangeHz must satisfy 0 < min < max.");
    }

    if (!Number.isFinite(config.tactileFeedbackSampleRate) || config.tactileFeedbackSampleRate <= 0) {
      violations.push("tactileFeedbackSampleRate must be strictly positive.");
    }

    const nyquistLimitHz = Number.isFinite(config.tactileFeedbackSampleRate)
      ? Math.max(0, config.tactileFeedbackSampleRate * 0.5)
      : 0;

    const isFrequencyWithinHumanBounds =
      Number.isFinite(min) && Number.isFinite(max) && min >= 20 && max <= 20000 && min < max;

    const contrastSpanRatio =
      Number.isFinite(config.wcagAAALargeContrastRatio) &&
      Number.isFinite(config.wcagAAMinimumContrastRatio) &&
      config.wcagAAMinimumContrastRatio > 0
        ? config.wcagAAALargeContrastRatio / config.wcagAAMinimumContrastRatio
        : 0;

    return Object.freeze({
      isValid: violations.length === 0,
      violations: Object.freeze(violations),
      nyquistLimitHz,
      isFrequencyWithinHumanBounds,
      contrastSpanRatio,
    });
  }

  /**
   * Verifies that a vibrotactile modulation frequency strictly respects the Shannon-Nyquist ceiling
   * for the active tactile feedback sample rate (f_mod < f_s / 2).
   */
  public static isTactileFrequencyNyquistSafe(
    modulationHz: number,
    sampleRateHz: number
  ): boolean {
    if (!Number.isFinite(modulationHz) || !Number.isFinite(sampleRateHz)) {
      return false;
    }
    if (modulationHz < 0 || sampleRateHz <= 0) {
      return false;
    }
    return modulationHz < sampleRateHz * 0.5;
  }

  /**
   * Clamps an audio cue frequency inside both configured bounds and Shannon-Nyquist safety.
   */
  public static clampSafeAudioFrequency(
    frequencyHz: number,
    config: AccessibilityEngineConfigModel,
    audioSampleRateHz: number = 48000
  ): number {
    const nyquistCap = Number.isFinite(audioSampleRateHz) && audioSampleRateHz > 0
      ? audioSampleRateHz * 0.49
      : 20000;
    const minHz = Math.max(20, Number.isFinite(config.frequencyRangeHz.min) ? config.frequencyRangeHz.min : 60);
    const maxHz = Math.min(
      nyquistCap,
      Number.isFinite(config.frequencyRangeHz.max) ? config.frequencyRangeHz.max : 12000
    );
    const safeMin = Math.min(minHz, maxHz);
    if (!Number.isFinite(frequencyHz)) {
      return safeMin;
    }
    return Math.max(safeMin, Math.min(maxHz, frequencyHz));
  }
}
