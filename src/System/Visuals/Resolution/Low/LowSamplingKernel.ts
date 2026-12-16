/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ResolutionOpticsMath, DisplayOpticsMetrics } from "../ResolutionOpticsMath";

export class LowSamplingKernel {
  /**
   * Computes exact integer-multiple nearest-neighbor upscaling from 320x240 base canvas
   * to avoid sub-pixel shimmer on retro pixel modes.
   */
  public static computeIntegerUpscaleFactor(
    targetWidth: number,
    targetHeight: number,
    baseWidth: number = 320,
    baseHeight: number = 240
  ): { integerScale: number; renderedWidth: number; renderedHeight: number; optics: DisplayOpticsMetrics } {
    const safeTw = ResolutionOpticsMath.clampDimension(targetWidth, 1);
    const safeTh = ResolutionOpticsMath.clampDimension(targetHeight, 1);
    const integerScale = Math.max(1, Math.floor(Math.min(safeTw / baseWidth, safeTh / baseHeight)));
    const renderedWidth = baseWidth * integerScale;
    const renderedHeight = baseHeight * integerScale;
    return {
      integerScale,
      renderedWidth,
      renderedHeight,
      optics: ResolutionOpticsMath.computeDisplayOpticsMetrics(renderedWidth, renderedHeight),
    };
  }
}
