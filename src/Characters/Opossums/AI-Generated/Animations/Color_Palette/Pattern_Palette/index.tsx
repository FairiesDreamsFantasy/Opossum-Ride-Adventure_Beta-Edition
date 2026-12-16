/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

export interface AIPatternSpec {
  id: string;
  densityPercent: number;
  contrastAlpha: number;
  dorsalStripeCount: number;
}

export const PATTERN_PRESET_SPECS: Record<string, AIPatternSpec> = {
  solid: { id: "solid", densityPercent: 0, contrastAlpha: 0.0, dorsalStripeCount: 0 },
  banded: { id: "banded", densityPercent: 32, contrastAlpha: 0.35, dorsalStripeCount: 4 },
  dappled: { id: "dappled", densityPercent: 28, contrastAlpha: 0.28, dorsalStripeCount: 0 },
  frost_tipped: { id: "frost_tipped", densityPercent: 45, contrastAlpha: 0.42, dorsalStripeCount: 1 },
  celestial: { id: "celestial", densityPercent: 38, contrastAlpha: 0.48, dorsalStripeCount: 2 }
};

export function resolvePatternSpec(patternLabel?: string): AIPatternSpec {
  const norm = (patternLabel || "").toLowerCase().trim();
  if (norm.includes("band") || norm.includes("stripe")) return PATTERN_PRESET_SPECS.banded;
  if (norm.includes("dap") || norm.includes("spot")) return PATTERN_PRESET_SPECS.dappled;
  if (norm.includes("frost") || norm.includes("tip") || norm.includes("silver")) return PATTERN_PRESET_SPECS.frost_tipped;
  if (norm.includes("star") || norm.includes("celestial") || norm.includes("glow")) return PATTERN_PRESET_SPECS.celestial;
  return PATTERN_PRESET_SPECS.solid;
}

export const PatternPalette: React.FC<{ pattern?: string }> = ({ pattern }) => {
  const spec = resolvePatternSpec(pattern);
  return (
    <div
      className="ai-pattern-palette"
      data-pattern-id={spec.id}
      data-pattern-density={spec.densityPercent}
      data-dorsal-stripes={spec.dorsalStripeCount}
    />
  );
};
