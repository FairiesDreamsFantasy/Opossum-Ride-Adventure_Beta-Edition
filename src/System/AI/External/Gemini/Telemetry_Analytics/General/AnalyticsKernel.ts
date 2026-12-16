/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Telemetry Metrics & Exponential Moving Average Solver
 */

export interface TelemetrySummary {
  mean: number;
  stdDev: number;
  min: number;
  max: number;
  count: number;
}

export class TelemetryAnalyticsSolver {
  public static computeEma(current: number, prevEma: number, alpha: number): number {
    const a = Math.max(0, Math.min(1, alpha));
    return a * current + (1 - a) * prevEma;
  }

  public static computeSummary(data: number[]): TelemetrySummary {
    if (data.length === 0) {
      return { mean: 0, stdDev: 0, min: 0, max: 0, count: 0 };
    }

    const count = data.length;
    const sum = data.reduce((a, b) => a + b, 0);
    const mean = sum / count;
    const min = Math.min(...data);
    const max = Math.max(...data);

    const variance = count > 1
      ? data.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (count - 1)
      : 0;

    return {
      mean,
      stdDev: Math.sqrt(variance),
      min,
      max,
      count
    };
  }
}
