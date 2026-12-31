/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Spatial Physics Kernel Bridge (64-bit IEEE-754 float implementation)
 * Provides Coulomb surface deceleration, allometric quadrupedal stride frequency,
 * and inverse-square Boids herd separation forces.
 */

export interface SpatialPhysicsKernel {
  coulomb_decel: (kineticFrictionMu: number, gravityMs2: number, dtSec: number, velocity: number) => number;
  allometric_stride_hz: (shoulderHeightM: number, speedMs: number) => number;
  boids_sep_inv_sq: (dx: number, distSq: number, separationRadiusSq: number) => number;
}

const KERNEL: SpatialPhysicsKernel = {
  coulomb_decel(kineticFrictionMu: number, gravityMs2: number, dtSec: number, velocity: number): number {
    const v = Number.isFinite(velocity) ? velocity : 0;
    const mu = Math.max(0.05, Number.isFinite(kineticFrictionMu) ? kineticFrictionMu : 0.6);
    const g = Math.max(0.1, Number.isFinite(gravityMs2) ? gravityMs2 : 9.80665);
    const dt = Math.max(0, Number.isFinite(dtSec) ? dtSec : 0.016);
    const decel = mu * g * dt;
    if (Math.abs(v) <= decel) return 0;
    return v > 0 ? v - decel : v + decel;
  },

  allometric_stride_hz(shoulderHeightM: number, speedMs: number): number {
    const h = Math.max(0.3, Number.isFinite(shoulderHeightM) ? shoulderHeightM : 1.9);
    const s = Math.max(0, Number.isFinite(speedMs) ? speedMs : 0);
    if (s <= 0.05) return 0.5;
    // Dynamic similarity (Froude number scaling): f ~ sqrt(g / h) scaled by speed ratio
    const naturalHz = Math.sqrt(9.80665 / h) / (2 * Math.PI);
    const froudeScale = Math.sqrt(s / Math.max(0.5, h));
    return Math.max(0.6, Math.min(4.2, naturalHz * (1.4 + froudeScale * 0.9)));
  },

  boids_sep_inv_sq(dx: number, distSq: number, separationRadiusSq: number): number {
    if (!Number.isFinite(distSq) || distSq <= 0.0001 || distSq >= separationRadiusSq) {
      return 0;
    }
    const falloff = 1 - distSq / separationRadiusSq;
    return (dx >= 0 ? 1 : -1) * Math.min(4.0, (falloff * Math.sqrt(separationRadiusSq)) / Math.max(0.25, distSq));
  }
};

export class SpatialPhysicsWasmEngine {
  public static getKernel(): SpatialPhysicsKernel {
    return KERNEL;
  }
}
