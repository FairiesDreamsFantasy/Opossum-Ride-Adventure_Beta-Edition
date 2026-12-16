/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Dynamic Stribeck & Coulomb Surface Friction Engine
 */

export interface SurfacePhysicsParameters {
  muStatic: number;
  muKinetic: number;
  stribeckVelocity: number;
  viscousCoeff: number;
  acousticAbsorption: number;
}

export class SurfaceFrictionModel {
  private static readonly PROFILES: Record<string, SurfacePhysicsParameters> = {
    grass: { muStatic: 0.65, muKinetic: 0.50, stribeckVelocity: 0.2, viscousCoeff: 0.05, acousticAbsorption: 0.25 },
    stone: { muStatic: 0.85, muKinetic: 0.70, stribeckVelocity: 0.1, viscousCoeff: 0.01, acousticAbsorption: 0.08 },
    snow: { muStatic: 0.20, muKinetic: 0.12, stribeckVelocity: 0.4, viscousCoeff: 0.02, acousticAbsorption: 0.75 },
    mud: { muStatic: 0.45, muKinetic: 0.35, stribeckVelocity: 0.3, viscousCoeff: 0.18, acousticAbsorption: 0.60 },
    wood: { muStatic: 0.60, muKinetic: 0.45, stribeckVelocity: 0.15, viscousCoeff: 0.02, acousticAbsorption: 0.18 },
    metal: { muStatic: 0.40, muKinetic: 0.30, stribeckVelocity: 0.1, viscousCoeff: 0.005, acousticAbsorption: 0.03 },
    water: { muStatic: 0.10, muKinetic: 0.05, stribeckVelocity: 0.5, viscousCoeff: 0.25, acousticAbsorption: 0.45 }
  };

  public static calculateFrictionForce(
    surfaceType: string,
    normalForceN: number,
    relativeVelocityMs: number
  ): number {
    const prof = this.PROFILES[surfaceType] || this.PROFILES.grass;
    const v = Math.abs(relativeVelocityMs);
    const vS = prof.stribeckVelocity;

    const deltaMu = prof.muStatic - prof.muKinetic;
    const decay = Math.exp(-Math.pow(v / vS, 2));
    const effectiveMu = prof.muKinetic + deltaMu * decay;

    const force = effectiveMu * normalForceN + prof.viscousCoeff * v;
    return relativeVelocityMs >= 0 ? force : -force;
  }
}
