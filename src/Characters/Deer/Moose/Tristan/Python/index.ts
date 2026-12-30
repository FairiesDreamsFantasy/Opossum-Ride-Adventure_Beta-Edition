/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Tristan Rapid Yearling Growth & Debt Analytics Model
 * Python Scientific Modeling Bridge
 */

export const TristanGrowthModelerPython = {
  classification: "Oversized Rapid-Growth Yearling Bull Allometry",
  baselineYearlingShoulderFeet: 5.25,
  tristanShoulderFeet: 7.0,

  computeGrowthAccelerationRatio: (): number => {
    return Number((7.0 / 5.25).toFixed(4)); // 1.3333x rapid growth factor
  },

  estimateYearlingBodyMassKg: (shoulderFeet: number = 7.0): number => {
    // Allometric scaling M ~ L^2.85 anchored to 290 kg typical 5.25 ft yearling
    const ratio = Math.max(0.5, shoulderFeet / 5.25);
    return Number((290 * Math.pow(ratio, 2.85)).toFixed(2));
  }
};

export default TristanGrowthModelerPython;
