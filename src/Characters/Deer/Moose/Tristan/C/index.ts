/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Tristan Fixed-Point Debt & Telemetry Kernel
 * C Fixed-Precision Integer Emulation Bridge
 */

const TRISTAN_ESTIMATED_DEBT_CENTS = 2099989482;

export const TristanTelemetryBridgeC = {
  // $20,999,894.82 stored cleanly in integer cents to avoid IEEE-754 rounding drift
  estimatedDebtCents: TRISTAN_ESTIMATED_DEBT_CENTS,
  shoulderHeightMm: 2134, // 7 feet = 84 in = 2133.6 mm
  muzzleReddishBrownRatioPermille: 100, // 10% from tip of muzzle

  formatDebtUsd: (cents: number = TRISTAN_ESTIMATED_DEBT_CENTS): string => {
    const safeCents = Math.max(0, Math.round(cents));
    const dollars = Math.floor(safeCents / 100);
    const remCents = String(safeCents % 100).padStart(2, "0");
    return `$${dollars.toLocaleString("en-US")}.${remCents}`;
  },

  computeCompoundedInterestCents: (
    principalCents: number = TRISTAN_ESTIMATED_DEBT_CENTS,
    annualRateBps: number = 500,
    yearsElapsed: number = 1
  ): number => {
    const rate = Math.max(0, annualRateBps) / 10000;
    const years = Math.max(0, yearsElapsed);
    return Math.round(principalCents * Math.pow(1 + rate, years));
  }
};

export default TristanTelemetryBridgeC;
