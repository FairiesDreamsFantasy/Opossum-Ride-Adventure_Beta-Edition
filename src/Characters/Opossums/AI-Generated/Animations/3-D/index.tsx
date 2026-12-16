/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "../../Types";
import { enforceAIOpossumBiometrics } from "../../Biometrics";
import { buildResolvedAIOpossumPalette } from "../../ColorPalette";

export interface AI3DSkeletalRig {
  shoulderMeters: number;
  bodyLengthMeters: number;
  riderSeatHeightMeters: number;
  earRadiusFactor: number;
  snoutAspectRatio: number;
  furryFaceRatio: number;
  coatHex: string;
  eyeHex: string;
}

export function computeAI3DSkeletalRig(data: AIOpossum): AI3DSkeletalRig {
  const clamped = enforceAIOpossumBiometrics(data);
  const palette = buildResolvedAIOpossumPalette(clamped);
  const shoulderInches = clamped.shoulderHeightInches || 60;
  const bodyLengthInches = clamped.bodyLengthInches || 84;
  const shoulderMeters = Number((shoulderInches * 0.0254).toFixed(4));
  const bodyLengthMeters = Number((bodyLengthInches * 0.0254).toFixed(4));

  return {
    shoulderMeters,
    bodyLengthMeters,
    riderSeatHeightMeters: Number((shoulderMeters * 0.85).toFixed(4)),
    earRadiusFactor: clamped.earSize === "Large" ? 1 / 7 : clamped.earSize === "Small" ? 1 / 12 : 1 / 9.5,
    snoutAspectRatio: clamped.snoutLength === "Long" ? 1.12 : clamped.snoutLength === "Short" ? 0.9 : 1.0,
    furryFaceRatio: Math.max(
      0,
      Math.min(1, (typeof clamped.furryFacePercent === "number" ? clamped.furryFacePercent : 80) / 100)
    ),
    coatHex: palette.coatHex,
    eyeHex: palette.eyeHex
  };
}

export const AICharacter3D: React.FC<{ data: AIOpossum }> = ({ data }) => {
  const rig = computeAI3DSkeletalRig(data);
  return (
    <div
      className="ai-character-3d"
      data-shoulder-m={rig.shoulderMeters}
      data-length-m={rig.bodyLengthMeters}
      data-rider-seat-m={rig.riderSeatHeightMeters}
    />
  );
};
