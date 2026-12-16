/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "../../Types";
import { buildResolvedAIOpossumPalette } from "../../ColorPalette";
import { TexturePalette } from "./Texture_Palette";
import { PatternPalette } from "./Pattern_Palette";

export const AIColorPalette: React.FC<{ data?: AIOpossum }> = ({ data }) => {
  const palette = data ? buildResolvedAIOpossumPalette(data) : null;
  return (
    <div
      className="ai-color-palette"
      data-coat-hex={palette?.coatHex || "#9ca3af"}
      data-eye-hex={palette?.eyeHex || "#2563eb"}
    >
      <TexturePalette furType={data?.furType} furryFacePercent={data?.furryFacePercent} />
      <PatternPalette pattern={data?.pattern} />
    </div>
  );
};
