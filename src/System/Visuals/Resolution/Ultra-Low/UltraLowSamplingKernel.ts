/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ResolutionOpticsMath, DisplayOpticsMetrics } from "../ResolutionOpticsMath";
import { validateUltraLowScale } from "./General/UltraLowScaleThresholds";

export class UltraLowSamplingKernel {
  public static computeScaledViewport(
    baseWidth: number,
    baseHeight: number,
    requestedScale: number = 0.15
  ): { width: number; height: number; scale: number; optics: DisplayOpticsMetrics } {
    const scale = validateUltraLowScale(requestedScale);
    const width = ResolutionOpticsMath.clampDimension(baseWidth * scale, 160, 640);
    const height = ResolutionOpticsMath.clampDimension(baseHeight * scale, 120, 480);
    return {
      width,
      height,
      scale,
      optics: ResolutionOpticsMath.computeDisplayOpticsMetrics(width, height),
    };
  }
}
