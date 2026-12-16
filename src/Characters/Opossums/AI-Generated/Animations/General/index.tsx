/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "../../Types";
import { enforceAIOpossumBiometrics } from "../../Biometrics";

export interface AIAnimationKinematics {
  strideFrequencyHz: number;
  gaitPhaseVelocityRadSec: number;
  tailCounterbalanceAmpDeg: number;
  verticalBounceInches: number;
  animationStyle: "Standard Opossum" | "Dynamic Scurry";
}

export function computeAIOpossumStrideKinematics(data?: AIOpossum): AIAnimationKinematics {
  const clamped = data ? enforceAIOpossumBiometrics(data) : null;
  const style = clamped?.animationStyle || "Standard Opossum";
  const lengthInches = clamped?.bodyLengthInches ?? 84;
  const shoulderInches = clamped?.shoulderHeightInches ?? 60;

  // Froude-number inspired pendulum frequency scaling: shorter legs cycle faster; longer body dampens pitch
  const legLengthMeters = Math.max(0.45, (shoulderInches * 0.48) * 0.0254);
  const baseHz = 1.65 / Math.sqrt(legLengthMeters);
  const styleMult = style === "Dynamic Scurry" ? 1.18 : 1.0;
  const strideFrequencyHz = Number(Math.max(1.4, Math.min(3.2, baseHz * styleMult)).toFixed(2));

  return {
    strideFrequencyHz,
    gaitPhaseVelocityRadSec: Number((2 * Math.PI * strideFrequencyHz).toFixed(2)),
    tailCounterbalanceAmpDeg: Number((Math.min(26, 12 + (88 / Math.max(58, lengthInches)) * 8)).toFixed(1)),
    verticalBounceInches: Number(Math.max(1.1, Math.min(3.4, shoulderInches * 0.038)).toFixed(2)),
    animationStyle: style
  };
}

export const AIAnimationGeneral: React.FC<{ data: AIOpossum }> = ({ data }) => {
  const kinematics = computeAIOpossumStrideKinematics(data);
  return (
    <div
      className="ai-animation-general"
      data-stride-hz={kinematics.strideFrequencyHz}
      data-gait-style={kinematics.animationStyle}
      data-tail-sweep-deg={kinematics.tailCounterbalanceAmpDeg}
    />
  );
};
