/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ResolutionOpticsMath, DisplayOpticsMetrics } from "../ResolutionOpticsMath";
import { validateVeryHighScale } from "./General/VeryHighScaleThresholds";

export class VeryHighSamplingKernel {
  public static computeSupersampledViewport(
    baseWidth: number = 1280,
    baseHeight: number = 720,
    requestedScale: number = 2.0
  ): { width: number; height: number; scale: number; mipBias: number; optics: DisplayOpticsMetrics } {
    const scale = validateVeryHighScale(requestedScale);
    const width = ResolutionOpticsMath.clampDimension(baseWidth * scale, 1920, 5120);
    const height = ResolutionOpticsMath.clampDimension(baseHeight * scale, 1080, 2880);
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
