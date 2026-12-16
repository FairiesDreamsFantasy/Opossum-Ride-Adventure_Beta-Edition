/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ResolutionConfig } from "../index";

export interface ResolutionInvariantValidation {
  readonly isValid: boolean;
  readonly violations: readonly string[];
  readonly normalizedConfig: ResolutionConfig;
}

/**
 * Runtime mathematical invariant verifier for ResolutionConfig definitions across all quality tiers.
 */
export class ResolutionInvariants {
  public static clampDevicePixelRatio(pixelRatio: number, min: number = 0.1, max: number = 3072): number {
    if (!Number.isFinite(pixelRatio) || pixelRatio <= 0) return 1.0;
    return Math.max(min, Math.min(max, pixelRatio));
  }

  public static validateResolutionConfig(config: ResolutionConfig): ResolutionInvariantValidation {
    const violations: string[] = [];

    if (!Number.isFinite(config.width) || config.width <= 0) {
      violations.push("Resolution width must be a strictly positive finite number.");
    }
    if (!Number.isFinite(config.height) || config.height <= 0) {
      violations.push("Resolution height must be a strictly positive finite number.");
    }
    if (!Number.isFinite(config.pixelRatio) || config.pixelRatio <= 0 || config.pixelRatio > 3072) {
      violations.push("Resolution pixelRatio must lie within (0, 3072].");
    }

    const safeWidth = Number.isFinite(config.width) && config.width > 0 ? Math.round(config.width) : 1920;
    const safeHeight = Number.isFinite(config.height) && config.height > 0 ? Math.round(config.height) : 1080;
    const aspect = safeWidth / safeHeight;
    if (aspect < 0.25 || aspect > 8.0) {
      violations.push("Display aspect ratio falls outside supported bounds [0.25, 8.0].");
    }

    return Object.freeze({
      isValid: violations.length === 0,
      violations: Object.freeze(violations),
      normalizedConfig: {
        width: safeWidth,
        height: safeHeight,
        pixelRatio: this.clampDevicePixelRatio(config.pixelRatio),
        antiAliasing: Boolean(config.antiAliasing),
      },
    });
  }
}
