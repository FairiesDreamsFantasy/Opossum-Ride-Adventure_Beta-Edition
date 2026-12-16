/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WelfordVarianceResult {
  readonly count: number;
  readonly mean: number;
  readonly populationVariance: number;
  readonly sampleVariance: number;
  readonly sampleStdDev: number;
}

/**
 * Cancellation-free, high-precision numeric kernels shared across polyglot Accessibility Engine bridges.
 */
export class PolyglotNumericKernels {
  /**
   * Welford's one-pass online algorithm for numerically stable mean and variance.
   * Avoids catastrophic cancellation present in naive E[X^2] - E[X]^2 formulas.
   */
  public static computeWelfordVariance(values: ArrayLike<number>): WelfordVarianceResult {
    let count = 0;
    let mean = 0;
    let m2 = 0;

    for (let i = 0; i < values.length; i++) {
      const x = values[i];
      if (!Number.isFinite(x)) continue;
      count++;
      const delta = x - mean;
      mean += delta / count;
      const delta2 = x - mean;
      m2 += delta * delta2;
    }

    if (count === 0) {
      return { count: 0, mean: 0, populationVariance: 0, sampleVariance: 0, sampleStdDev: 0 };
    }

    const populationVariance = m2 / count;
    const sampleVariance = count > 1 ? m2 / (count - 1) : 0;

    return {
      count,
      mean,
      populationVariance: Math.max(0, populationVariance),
      sampleVariance: Math.max(0, sampleVariance),
      sampleStdDev: Math.sqrt(Math.max(0, sampleVariance)),
    };
  }

  /**
   * Computes the Frobenius norm ||A||_F = sqrt(Σ |a_ij|^2) using overflow-safe scaling.
   */
  public static computeMatrixFrobeniusNorm(matrix: readonly (readonly number[])[]): number {
    let scale = 0;
    let sumSqScaled = 1;
    let hasNonZero = false;

    for (let r = 0; r < matrix.length; r++) {
      const row = matrix[r];
      for (let c = 0; c < row.length; c++) {
        const val = row[c];
        if (!Number.isFinite(val) || val === 0) continue;
        const absVal = Math.abs(val);
        if (!hasNonZero) {
          scale = absVal;
          sumSqScaled = 1;
          hasNonZero = true;
        } else if (scale < absVal) {
          const ratio = scale / absVal;
          sumSqScaled = 1 + sumSqScaled * ratio * ratio;
          scale = absVal;
        } else {
          const ratio = absVal / scale;
          sumSqScaled += ratio * ratio;
        }
      }
    }

    return hasNonZero ? scale * Math.sqrt(sumSqScaled) : 0;
  }

  /**
   * Evaluates a smooth cubic Hermite spline between p0 (tangent m0) and p1 (tangent m1) for t ∈ [0, 1].
   */
  public static evaluateCubicHermite(
    p0: number,
    m0: number,
    p1: number,
    m1: number,
    t: number
  ): number {
    const safeT = Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
    const t2 = safeT * safeT;
    const t3 = t2 * safeT;

    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + safeT;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;

    const sP0 = Number.isFinite(p0) ? p0 : 0;
    const sM0 = Number.isFinite(m0) ? m0 : 0;
    const sP1 = Number.isFinite(p1) ? p1 : 0;
    const sM1 = Number.isFinite(m1) ? m1 : 0;

    return h00 * sP0 + h10 * sM0 + h01 * sP1 + h11 * sM1;
  }

  /**
   * Computes linearized ITU-R BT.709 relative luminances into a zero-allocation Float64Array
   * for packed RGBA or RGB tuples.
   */
  public static computeBatchRelativeLuminance(
    rgbTriples: readonly [number, number, number][],
    outBuffer?: Float64Array
  ): Float64Array {
    const len = rgbTriples.length;
    const output = outBuffer && outBuffer.length >= len ? outBuffer : new Float64Array(len);

    for (let i = 0; i < len; i++) {
      const [rawR, rawG, rawB] = rgbTriples[i];
      const rNorm = Math.max(0, Math.min(1, (Number.isFinite(rawR) ? rawR : 0) / 255));
      const gNorm = Math.max(0, Math.min(1, (Number.isFinite(rawG) ? rawG : 0) / 255));
      const bNorm = Math.max(0, Math.min(1, (Number.isFinite(rawB) ? rawB : 0) / 255));

      const rLin = rNorm <= 0.04045 ? rNorm / 12.92 : Math.pow((rNorm + 0.055) / 1.055, 2.4);
      const gLin = gNorm <= 0.04045 ? gNorm / 12.92 : Math.pow((gNorm + 0.055) / 1.055, 2.4);
      const bLin = bNorm <= 0.04045 ? bNorm / 12.92 : Math.pow((bNorm + 0.055) / 1.055, 2.4);

      output[i] = 0.2126 * rLin + 0.7152 * gLin + 0.0722 * bLin;
    }

    return output;
  }
}
