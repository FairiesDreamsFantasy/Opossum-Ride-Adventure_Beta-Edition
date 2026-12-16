/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "../../Types";
import {
  AI_OPOSSUM_BIOMETRIC_MINIMUMS,
  deriveAIOpossumBiometrics,
  enforceAIOpossumBiometrics
} from "../../Biometrics";

export interface AIEnforcedGeometryVector {
  sex: "Jill" | "Jack";
  shoulderHeightInches: number;
  bodyLengthInches: number;
  bodyWidthInches: number;
  headWidthInches: number;
  headHeightInches: number;
  minAllowedShoulderInches: number;
  minAllowedLengthInches: number;
  lengthToShoulderRatio: number;
}

export function computeAIEnforcedGeometry(data?: AIOpossum): AIEnforcedGeometryVector {
  const clamped = data ? enforceAIOpossumBiometrics(data) : null;
  const sex = clamped?.sex || "Jill";
  const mins = sex === "Jack" ? AI_OPOSSUM_BIOMETRIC_MINIMUMS.Jack : AI_OPOSSUM_BIOMETRIC_MINIMUMS.Jill;
  const fallback = deriveAIOpossumBiometrics(sex, 1.0, "Standard", 1.0);

  const shoulderHeightInches = clamped?.shoulderHeightInches ?? fallback.shoulderHeightInches;
  const bodyLengthInches = clamped?.bodyLengthInches ?? fallback.bodyLengthInches;
  const bodyWidthInches = clamped?.bodyWidthInches ?? fallback.bodyWidthInches;
  const headWidthInches = clamped?.headWidthInches ?? fallback.headWidthInches;
  const headHeightInches = clamped?.headHeightInches ?? fallback.headHeightInches;

  return {
    sex,
    shoulderHeightInches,
    bodyLengthInches,
    bodyWidthInches,
    headWidthInches,
    headHeightInches,
    minAllowedShoulderInches: mins.minShoulderHeightInches,
    minAllowedLengthInches: mins.minBodyLengthInches,
    lengthToShoulderRatio: Number((bodyLengthInches / Math.max(1, shoulderHeightInches)).toFixed(3))
  };
}

export const AIAnimationGeometry: React.FC<{ data?: AIOpossum }> = ({ data }) => {
  const vector = computeAIEnforcedGeometry(data);
  return (
    <div
      className="ai-animation-geometry"
      data-sex={vector.sex}
      data-shoulder-in={vector.shoulderHeightInches}
      data-length-in={vector.bodyLengthInches}
      data-min-shoulder-in={vector.minAllowedShoulderInches}
      data-min-length-in={vector.minAllowedLengthInches}
    />
  );
};
