/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "../../Types";
import { enforceAIOpossumBiometrics } from "../../Biometrics";

export interface AIPixelGridSpec {
  texelDensityPerFoot: number;
  spriteWidthPx: number;
  spriteHeightPx: number;
  nearestNeighborSampling: true;
  quantizedScaleRatio: number;
}

export function computeAIPixelGridSpec(data?: AIOpossum): AIPixelGridSpec {
  const clamped = data ? enforceAIOpossumBiometrics(data) : null;
  const lengthFt = (clamped?.bodyLengthInches ?? 84) / 12;
  const shoulderFt = (clamped?.shoulderHeightInches ?? 60) / 12;
  const texelDensityPerFoot = 16;

  return {
    texelDensityPerFoot,
    spriteWidthPx: Math.max(64, Math.round(lengthFt * texelDensityPerFoot)),
    spriteHeightPx: Math.max(48, Math.round(shoulderFt * texelDensityPerFoot)),
    nearestNeighborSampling: true,
    quantizedScaleRatio: Number((Math.round((clamped?.size ?? 1.0) * 8) / 8).toFixed(3))
  };
}

export const AIAnimationPixelations: React.FC<{ data?: AIOpossum }> = ({ data }) => {
  const spec = computeAIPixelGridSpec(data);
  return (
    <div
      className="ai-animation-pixelations"
      data-pixel-width={spec.spriteWidthPx}
      data-pixel-height={spec.spriteHeightPx}
      data-texel-density={spec.texelDensityPerFoot}
    />
  );
};
