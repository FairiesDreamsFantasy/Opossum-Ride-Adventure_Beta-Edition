/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "../Types";
import {
  calculateAIOpossumRiderCapacity,
  enforceAIOpossumBiometrics,
  formatInchesCompact,
  formatInchesToFeetAndInches
} from "../Biometrics";

export interface GeneralCharacterSpec {
  id: string;
  name: string;
  sex: "Jill" | "Jack";
  normalizedScale: number;
  shoulderHeightInches: number;
  bodyLengthInches: number;
  bodyWidthInches: number;
  shoulderHeightLabel: string;
  bodyLengthLabel: string;
  maxRiderCapacityLabel: string;
  vocalPitchLabel: "Lower Pitch" | "Standard Pitch" | "Higher Pitch";
}

export function buildGeneralCharacterSpec(data: AIOpossum): GeneralCharacterSpec {
  const clamped = enforceAIOpossumBiometrics(data);
  const shoulder = clamped.shoulderHeightInches || (clamped.sex === "Jill" ? 60 : 36);
  const length = clamped.bodyLengthInches || (clamped.sex === "Jill" ? 84 : 58);
  const width = clamped.bodyWidthInches || (clamped.sex === "Jill" ? 36 : 28);
  const capacity = calculateAIOpossumRiderCapacity(shoulder, length);

  return {
    id: clamped.id,
    name: clamped.name,
    sex: clamped.sex,
    normalizedScale: clamped.size,
    shoulderHeightInches: shoulder,
    bodyLengthInches: length,
    bodyWidthInches: width,
    shoulderHeightLabel: formatInchesCompact(shoulder),
    bodyLengthLabel: formatInchesToFeetAndInches(length),
    maxRiderCapacityLabel: capacity.label,
    vocalPitchLabel: clamped.size > 1.02 ? "Lower Pitch" : clamped.size < 0.98 ? "Higher Pitch" : "Standard Pitch"
  };
}

export const AICharacterGeneral: React.FC<{ data: AIOpossum }> = ({ data }) => {
  const spec = buildGeneralCharacterSpec(data);
  return (
    <div
      className="ai-character-general"
      data-opossum-id={spec.id}
      data-opossum-sex={spec.sex}
      data-shoulder-height-inches={spec.shoulderHeightInches}
      data-body-length-inches={spec.bodyLengthInches}
      data-rider-capacity={spec.maxRiderCapacityLabel}
      aria-label={`${spec.name} (${spec.sex}), shoulder height ${spec.shoulderHeightLabel}`}
    />
  );
};
