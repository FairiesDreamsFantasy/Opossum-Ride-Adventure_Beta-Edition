/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ResolutionOpticsMath, DisplayOpticsMetrics } from "../ResolutionOpticsMath";

export class HighSamplingKernel {
  public static evaluateFullHDOptics(
    pixelRatio: number = 2.0,
    refreshHz: number = 60
  ): { effectiveWidth: number; effectiveHeight: number; optics: DisplayOpticsMetrics } {
    const dpr = Number.isFinite(pixelRatio) && pixelRatio > 0 ? Math.min(4, pixelRatio) : 2.0;
    const effectiveWidth = Math.round(1920 * (dpr >= 1 ? 1 : dpr));
    const effectiveHeight = Math.round(1080 * (dpr >= 1 ? 1 : dpr));
    return {
      effectiveWidth,
      effectiveHeight,
      optics: ResolutionOpticsMath.computeDisplayOpticsMetrics(effectiveWidth, effectiveHeight, 70, refreshHz),
    };
  }
}
