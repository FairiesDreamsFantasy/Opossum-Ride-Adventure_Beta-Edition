/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ResolutionOpticsMath, DisplayOpticsMetrics } from "../ResolutionOpticsMath";

export class EightThousandOneHundredNinetyTwoKDisplayOptics {
  public static readonly SPEC = Object.freeze({ width: 7864320, height: 4423680, scaleMultiplier: 3072 });

  public static getOpticalTelemetry(fovDeg: number = 70, refreshHz: number = 60): DisplayOpticsMetrics {
    return ResolutionOpticsMath.computeDisplayOpticsMetrics(this.SPEC.width, this.SPEC.height, fovDeg, refreshHz);
  }

  public static computeTilePartition(
    maxHardwareTextureDim: number = 4096
  ): { tileColumns: number; tileRows: number; totalTiles: number; maxTileDim: number } {
    const safeTileDim = ResolutionOpticsMath.clampDimension(maxHardwareTextureDim, 256, 16384);
    const tileColumns = Math.ceil(this.SPEC.width / safeTileDim);
    const tileRows = Math.ceil(this.SPEC.height / safeTileDim);
    return {
      tileColumns,
      tileRows,
      totalTiles: tileColumns * tileRows,
      maxTileDim: safeTileDim,
    };
  }
}
