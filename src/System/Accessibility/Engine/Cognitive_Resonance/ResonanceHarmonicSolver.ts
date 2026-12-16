/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const GOLDEN_RATIO = (1 + Math.sqrt(5)) * 0.5;

export interface SecondOrderDampedState {
  position: number;
  velocity: number;
}

/**
 * Mathematical harmonic and information-theoretic solvers for cognitive resonance accessibility signals.
 */
export class ResonanceHarmonicSolver {
  /**
   * Computes Shannon information entropy H(X) = -Σ p_i log2(p_i) (in bits/symbol) over a string hash.
   * Useful for estimating visual state complexity and pacing neuro-assistive pulse rates.
   */
  public static computeShannonEntropyBits(visualHash: string): number {
    if (!visualHash || visualHash.length === 0) {
      return 0;
    }
    const counts = new Map<number, number>();
    for (let i = 0; i < visualHash.length; i++) {
      const code = visualHash.charCodeAt(i);
      counts.set(code, (counts.get(code) ?? 0) + 1);
    }
    const invLen = 1 / visualHash.length;
    let entropy = 0;
    for (const count of counts.values()) {
      const p = count * invLen;
      if (p > 0) {
        entropy -= p * Math.log2(p);
      }
    }
    return Number.isFinite(entropy) ? Math.max(0, entropy) : 0;
  }

  /**
   * Computes normalized entropy in [0, 1] relative to the maximum possible entropy log2(|unique| or |len|).
   */
  public static computeNormalizedComplexity(visualHash: string): number {
    if (!visualHash || visualHash.length <= 1) {
      return 0;
    }
    const entropy = this.computeShannonEntropyBits(visualHash);
    const maxBits = Math.log2(visualHash.length);
    if (!Number.isFinite(maxBits) || maxBits <= 0) {
      return 0;
    }
    return Math.max(0, Math.min(1, entropy / maxBits));
  }

  /**
   * Synthesizes a consonant Golden-Ratio / Harmonic partial spectrum centered around fundamentalHz.
   * Avoids harsh beating intervals by weighting amplitudes at 1 / (n + 1).
   */
  public static synthesizeHarmonicSeries(
    fundamentalHz: number,
    partials: number = 4,
    useGoldenScaling: boolean = false
  ): Array<{ partialIndex: number; frequencyHz: number; amplitude: number }> {
    const safeFundamental = Number.isFinite(fundamentalHz) && fundamentalHz > 0 ? fundamentalHz : 440;
    const count = Math.max(1, Math.min(16, Math.floor(Number.isFinite(partials) ? partials : 4)));
    const spectrum: Array<{ partialIndex: number; frequencyHz: number; amplitude: number }> = [];

    let ampSum = 0;
    for (let i = 0; i < count; i++) {
      const ratio = useGoldenScaling ? Math.pow(GOLDEN_RATIO, i * 0.5) : i + 1;
      const freq = safeFundamental * ratio;
      const amp = 1 / (i + 1);
      ampSum += amp;
      spectrum.push({
        partialIndex: i + 1,
        frequencyHz: freq,
        amplitude: amp,
      });
    }

    // L1 amplitude normalization prevents clipping across partials
    if (ampSum > 0) {
      for (let i = 0; i < spectrum.length; i++) {
        spectrum[i].amplitude /= ampSum;
      }
    }
    return spectrum;
  }

  /**
   * Semi-implicit Euler step for a critically damped (ζ = 1) second-order smoothing spring:
   * x'' + 2 * ω_n * x' + ω_n^2 * (x - target) = 0.
   * Guarantees zero overshoot and bounded monotonic convergence for cognitive pulse envelopes.
   */
  public static stepCriticallyDampedFilter(
    state: SecondOrderDampedState,
    target: number,
    naturalFreqRadPerSec: number,
    dtSec: number
  ): SecondOrderDampedState {
    const safeTarget = Number.isFinite(target) ? target : 0;
    const omega = Number.isFinite(naturalFreqRadPerSec) ? Math.max(0.001, Math.min(200, naturalFreqRadPerSec)) : 12;
    const safeDt = Number.isFinite(dtSec) ? Math.max(0, Math.min(0.1, dtSec)) : 0;
    const pos = Number.isFinite(state.position) ? state.position : 0;
    const vel = Number.isFinite(state.velocity) ? state.velocity : 0;

    if (safeDt === 0) {
      return { position: pos, velocity: vel };
    }

    // Sub-step if omega * dt > 0.5 to preserve unconditional numerical stability
    const subSteps = Math.max(1, Math.ceil((omega * safeDt) / 0.5));
    const h = safeDt / subSteps;
    let p = pos;
    let v = vel;

    for (let s = 0; s < subSteps; s++) {
      const accel = -omega * omega * (p - safeTarget) - 2 * omega * v;
      v += accel * h;
      p += v * h;
    }

    return {
      position: Number.isFinite(p) ? p : safeTarget,
      velocity: Number.isFinite(v) ? v : 0,
    };
  }
}
