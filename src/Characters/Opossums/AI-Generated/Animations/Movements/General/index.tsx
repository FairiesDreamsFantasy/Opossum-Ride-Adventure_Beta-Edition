/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "../../../Types";
import { enforceAIOpossumBiometrics } from "../../../Biometrics";

export interface AIMovementEnvelope {
  maxTrotSpeedMps: number;
  jumpImpulseMps: number;
  rotationalInertiaFactor: number;
  dorsalTurnRateDegSec: number;
}

export function computeMovementEnvelope(data?: AIOpossum): AIMovementEnvelope {
  const clamped = data ? enforceAIOpossumBiometrics(data) : null;
  const shoulderInches = clamped?.shoulderHeightInches ?? 60;
  const lengthInches = clamped?.bodyLengthInches ?? 84;
  const isDynamic = clamped?.animationStyle === "Dynamic Scurry";

  // Biomechanical velocity scaling: stride reach scales with shoulder height; longer bodies stabilize yaw inertia
  const baseSpeed = 4.8 + (shoulderInches - 36) * 0.055;
  const maxTrotSpeedMps = Number((baseSpeed * (isDynamic ? 1.12 : 1.0)).toFixed(2));
  const jumpImpulseMps = Number((4.6 + Math.sqrt(shoulderInches / 60) * 1.4).toFixed(2));
  const rotationalInertiaFactor = Number(Math.pow(lengthInches / 84, 1.35).toFixed(3));
  const dorsalTurnRateDegSec = Number((135 / Math.max(0.75, rotationalInertiaFactor)).toFixed(1));

  return {
    maxTrotSpeedMps,
    jumpImpulseMps,
    rotationalInertiaFactor,
    dorsalTurnRateDegSec
  };
}

export const MovementGeneral: React.FC<{ data?: AIOpossum }> = ({ data }) => {
  const env = computeMovementEnvelope(data);
  return (
    <div
      className="movement-general"
      data-max-speed-mps={env.maxTrotSpeedMps}
      data-jump-impulse-mps={env.jumpImpulseMps}
      data-turn-rate-deg-s={env.dorsalTurnRateDegSec}
    />
  );
};
