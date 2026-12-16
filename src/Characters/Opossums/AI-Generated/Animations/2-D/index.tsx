/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "../../Types";
import { enforceAIOpossumBiometrics } from "../../Biometrics";
import { resolveOpossumColorHex } from "../../ColorPalette";

export interface AI2DPlanarProjection {
  ellipseRxPx: number;
  ellipseRyPx: number;
  tailLengthPx: number;
  snoutRadiusPx: number;
  coatHex: string;
  noseHex: string;
}

export function computeAI2DPlanarProjection(data: AIOpossum): AI2DPlanarProjection {
  const clamped = enforceAIOpossumBiometrics(data);
  const lengthInches = clamped.bodyLengthInches || 84;
  const widthInches = clamped.bodyWidthInches || 36;
  const scaleFactor = Math.max(0.8, Math.min(1.25, lengthInches / 90));
  const aspect = Math.max(0.65, Math.min(1.15, widthInches / (lengthInches * 0.44)));

  return {
    ellipseRxPx: Number((13 * scaleFactor * aspect).toFixed(2)),
    ellipseRyPx: Number((17 * scaleFactor).toFixed(2)),
    tailLengthPx: Number((14 * scaleFactor).toFixed(2)),
    snoutRadiusPx: Number((7 * scaleFactor * (clamped.snoutLength === "Long" ? 1.1 : 1.0)).toFixed(2)),
    coatHex: resolveOpossumColorHex(clamped.color, clamped.colorHex),
    noseHex: resolveOpossumColorHex(clamped.noseColor, clamped.noseColorHex)
  };
}

export const AICharacter2D: React.FC<{ data: AIOpossum }> = ({ data }) => {
  const proj = computeAI2DPlanarProjection(data);
  return (
    <div
      className="ai-character-2d"
      data-rx={proj.ellipseRxPx}
      data-ry={proj.ellipseRyPx}
      data-coat-hex={proj.coatHex}
    />
  );
};
