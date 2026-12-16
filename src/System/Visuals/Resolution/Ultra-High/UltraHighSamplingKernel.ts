/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ResolutionOpticsMath, DisplayOpticsMetrics } from "../ResolutionOpticsMath";
import { validateUltraHighScale } from "./General/UltraHighScaleThresholds";

export class UltraHighSamplingKernel {
  public static computeSupersampledViewport(
    baseWidth: number = 1920,
    baseHeight: number = 1080,
    requestedScale: number = 4.0
  ): { width: number; height: number; scale: number; mipBias: number; optics: DisplayOpticsMetrics } {
    const scale = validateUltraHighScale(requestedScale);
    const width = ResolutionOpticsMath.clampDimension(baseWidth * scale, 3840, 15360);
    const height = ResolutionOpticsMath.clampDimension(baseHeight * scale, 2160, 8640);
    const mipBias = -Math.log2(scale);
    return {
      width,
      height,
      scale,
      mipBias,
      optics: ResolutionOpticsMath.computeDisplayOpticsMetrics(width, height),
    };
  }
}
