/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ResolutionOpticsMath, DisplayOpticsMetrics } from "../ResolutionOpticsMath";
import { validateVeryLowScale } from "./General/VeryLowScaleThresholds";

export class VeryLowSamplingKernel {
  public static computeScaledViewport(
    baseWidth: number,
    baseHeight: number,
    requestedScale: number = 0.35
  ): { width: number; height: number; scale: number; optics: DisplayOpticsMetrics } {
    const scale = validateVeryLowScale(requestedScale);
    const width = ResolutionOpticsMath.clampDimension(baseWidth * scale, 320, 960);
    const height = ResolutionOpticsMath.clampDimension(baseHeight * scale, 240, 720);
    return {
      width,
      height,
      scale,
      optics: ResolutionOpticsMath.computeDisplayOpticsMetrics(width, height),
    };
  }
}
