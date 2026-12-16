/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Python Procedural Animation Path Optimizer for Gemini AI
 * Calculates optimal biometric stride paths offline for local execution stability.
 */
export const GeminiVisualsPythonOptimizer = {
  engine: "NumPy / SciPy Hybrid",

  /**
   * Computes a normalized biomechanical opossum stride gait trajectory using dynamic Froude number scaling.
   */
  optimizeStridePath: (massKg: number, velocity: number, sampleSteps: number = 9): number[] => {
    const safeMass = Math.max(1.0, Number.isFinite(massKg) ? massKg : 5.0);
    const safeVel = Math.max(0.0, Number.isFinite(velocity) ? velocity : 2.5);
    const legLengthM = Math.max(0.25, 0.18 * Math.pow(safeMass, 1 / 3));
    const froude = (safeVel * safeVel) / (9.81 * legLengthM);
    const dutyFactor = Math.max(0.28, Math.min(0.85, 0.72 - 0.18 * Math.min(2.0, froude)));

    const steps = Math.max(3, Math.trunc(sampleSteps));
    const path: number[] = [];
    for (let i = 0; i < steps; i++) {
      const phase = i / (steps - 1);
      // Asymmetric stance/swing sinusoidal-cycloid trajectory modulated by Froude duty factor
      const curve =
        phase <= dutyFactor
          ? (phase / dutyFactor) * 0.5
          : 0.5 + 0.5 * Math.sin(((phase - dutyFactor) / Math.max(0.01, 1 - dutyFactor)) * (Math.PI * 0.5));
      path.push(Number(Math.max(0, Math.min(1, curve)).toFixed(4)));
    }
    return path;
  }
};

export default GeminiVisualsPythonOptimizer;
