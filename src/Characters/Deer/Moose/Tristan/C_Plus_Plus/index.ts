/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Tristan Yearling Bull Kinematics Kernel
 * Native C++ High-Inertia Simulation Bridge
 */

const TRISTAN_OVERSIZED_YEARLING_MASS_KG = 495.0;

export const TristanKinematicsKernelCPP = {
  oversizedYearlingMassKg: TRISTAN_OVERSIZED_YEARLING_MASS_KG,
  shoulderHeightMeters: 2.1336, // 7.0 ft
  muzzlePatchFraction: 0.10, // 10% reddish-brown muzzle tip

  computeMomentum: (velocityMs: number, massKg: number = TRISTAN_OVERSIZED_YEARLING_MASS_KG): number => {
    return Number((massKg * velocityMs).toFixed(4));
  },

  computeAntlerChargeImpactJoules: (velocityMs: number): number => {
    return Number((0.5 * TRISTAN_OVERSIZED_YEARLING_MASS_KG * velocityMs * velocityMs).toFixed(2));
  },

  getYearlingAntlerExtents: (antlerSpreadFeet: number = 5.8): { halfWidthM: number; halfHeightM: number; halfDepthM: number } => {
    const halfWidthM = (antlerSpreadFeet * 0.3048) / 2.0;
    return {
      halfWidthM: Number(halfWidthM.toFixed(4)),
      halfHeightM: 0.31,
      halfDepthM: 0.38
    };
  }
};

export default TristanKinematicsKernelCPP;
