/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const TAU = Math.PI * 2;

export interface KuramotoOrderResult {
  readonly coherenceR: number;
  readonly meanPhaseRad: number;
  readonly circularVariance: number;
}

/**
 * Coupled oscillator synchronization and phase-coherence kinematics
 * for Cognitive_Resonance neural-assistive timing stabilization.
 */
export class NeuralCadenceOscillator {
  private phasesRad: Float64Array;
  private naturalFreqsRadPerSec: Float64Array;

  constructor(oscillatorCount: number = 8, baseFrequencyHz: number = 1.5) {
    const count = Math.max(1, Math.min(128, Math.floor(Number.isFinite(oscillatorCount) ? oscillatorCount : 8)));
    const safeFreqHz = Number.isFinite(baseFrequencyHz) && baseFrequencyHz > 0 ? baseFrequencyHz : 1.5;

    this.phasesRad = new Float64Array(count);
    this.naturalFreqsRadPerSec = new Float64Array(count);

    for (let i = 0; i < count; i++) {
      // Deterministic evenly distributed initial phases & slight natural detuning
      this.phasesRad[i] = (TAU * i) / count;
      const detune = ((i - (count - 1) * 0.5) / Math.max(1, count)) * 0.12;
      this.naturalFreqsRadPerSec[i] = TAU * safeFreqHz * (1 + detune);
    }
  }

  /**
   * Computes the Kuramoto complex order parameter:
   * r * exp(i * ψ) = (1 / N) * Σ_j exp(i * θ_j).
   */
  public static computeKuramotoOrder(phasesRad: ArrayLike<number>): KuramotoOrderResult {
    const n = phasesRad.length;
    if (n <= 0) {
      return { coherenceR: 0, meanPhaseRad: 0, circularVariance: 1 };
    }

    let sumCos = 0;
    let sumSin = 0;
    let validCount = 0;

    for (let i = 0; i < n; i++) {
      const theta = phasesRad[i];
      if (Number.isFinite(theta)) {
        sumCos += Math.cos(theta);
        sumSin += Math.sin(theta);
        validCount++;
      }
    }

    if (validCount === 0) {
      return { coherenceR: 0, meanPhaseRad: 0, circularVariance: 1 };
    }

    const avgCos = sumCos / validCount;
    const avgSin = sumSin / validCount;
    const r = Math.max(0, Math.min(1, Math.hypot(avgCos, avgSin)));
    const meanPhaseRad = Math.atan2(avgSin, avgCos);

    return {
      coherenceR: r,
      meanPhaseRad,
      circularVariance: Math.max(0, 1 - r),
    };
  }

  /**
   * Advances coupled oscillators under the mean-field Kuramoto ODE:
   * dθ_i / dt = ω_i + K * r * sin(ψ - θ_i).
   */
  public step(dtSec: number, couplingStrengthK: number = 2.0): KuramotoOrderResult {
    const safeDt = Number.isFinite(dtSec) ? Math.max(0, Math.min(0.1, dtSec)) : 0;
    const safeK = Number.isFinite(couplingStrengthK) ? Math.max(0, Math.min(50, couplingStrengthK)) : 0;
    const order = NeuralCadenceOscillator.computeKuramotoOrder(this.phasesRad);

    if (safeDt === 0) {
      return order;
    }

    const n = this.phasesRad.length;
    for (let i = 0; i < n; i++) {
      const dTheta =
        this.naturalFreqsRadPerSec[i] +
        safeK * order.coherenceR * Math.sin(order.meanPhaseRad - this.phasesRad[i]);
      let next = (this.phasesRad[i] + dTheta * safeDt) % TAU;
      if (next < 0) next += TAU;
      this.phasesRad[i] = next;
    }

    return NeuralCadenceOscillator.computeKuramotoOrder(this.phasesRad);
  }

  /**
   * Evaluates a bounded raised-cosine envelope in [0, 1] to prevent abrupt stimulus onset/offset transients.
   */
  public static evaluateRaisedCosineEnvelope(normalizedPhase: number): number {
    if (!Number.isFinite(normalizedPhase)) {
      return 0;
    }
    const wrapped = normalizedPhase - Math.floor(normalizedPhase);
    return 0.5 * (1 - Math.cos(TAU * wrapped));
  }

  public getPhasesSnapshot(): number[] {
    return Array.from(this.phasesRad);
  }
}
