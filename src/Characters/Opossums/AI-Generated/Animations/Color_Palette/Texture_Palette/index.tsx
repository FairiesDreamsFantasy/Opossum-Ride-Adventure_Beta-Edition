/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

export interface AITextureSpec {
  furType: "Furry" | "Smooth";
  roughnessScalar: number;
  specularHighlightAlpha: number;
  guardHairLengthInches: number;
  furryFaceCoverageRatio: number;
}

export function resolveTextureSpec(furType?: "Furry" | "Smooth", furryFacePercent?: number): AITextureSpec {
  const resolvedFur: "Furry" | "Smooth" = furType === "Smooth" ? "Smooth" : "Furry";
  const coverage = Math.max(0, Math.min(100, typeof furryFacePercent === "number" ? furryFacePercent : 80)) / 100;
  return {
    furType: resolvedFur,
    roughnessScalar: resolvedFur === "Furry" ? 0.78 : 0.42,
    specularHighlightAlpha: resolvedFur === "Furry" ? 0.22 : 0.48,
    guardHairLengthInches: resolvedFur === "Furry" ? 1.85 : 0.65,
    furryFaceCoverageRatio: Number(coverage.toFixed(2))
  };
}

export const TexturePalette: React.FC<{ furType?: "Furry" | "Smooth"; furryFacePercent?: number }> = ({
  furType,
  furryFacePercent
}) => {
  const spec = resolveTextureSpec(furType, furryFacePercent);
  return (
    <div
      className="ai-texture-palette"
      data-fur-type={spec.furType}
      data-roughness={spec.roughnessScalar}
      data-face-coverage={spec.furryFaceCoverageRatio}
    />
  );
};
