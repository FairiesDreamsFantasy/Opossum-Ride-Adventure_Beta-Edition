/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Cognitive_Resonance Engine: Direct Neural Sync
 */

import { ResonanceHarmonicSolver } from "./ResonanceHarmonicSolver";
import { NeuralCadenceOscillator } from "./NeuralCadenceOscillator";

export * from "./ResonanceHarmonicSolver";
export * from "./NeuralCadenceOscillator";

export class CognitiveResonanceBridge {
  /**
   * Transforms visual game state into a cognitive pulse for neuro-assistive devices.
   */
  public static mapVisualToCognitive(visualHash: string): number[] {
    return visualHash.split('').map(char => char.charCodeAt(0) * 0.01);
  }

  /**
   * Models the resonance frequency for a specific accessibility profile.
   */
  public static getTargetFrequency(profileId: string): number {
    return profileId === "ULTRA_FOCUS" ? 432 : 440; // Frequency in Hz
  }

  /**
   * Computes Shannon information complexity in [0, 1] and normalized harmonic partials for the given visual state.
   */
  public static computeResonanceComplexityMetrics(visualHash: string, profileId: string) {
    const entropyBits = ResonanceHarmonicSolver.computeShannonEntropyBits(visualHash);
    const normalizedComplexity = ResonanceHarmonicSolver.computeNormalizedComplexity(visualHash);
    const fundamentalHz = this.getTargetFrequency(profileId);
    const harmonicSpectrum = ResonanceHarmonicSolver.synthesizeHarmonicSeries(fundamentalHz, 4, false);
    return {
      entropyBits,
      normalizedComplexity,
      fundamentalHz,
      harmonicSpectrum,
    };
  }
}

export default CognitiveResonanceBridge;

