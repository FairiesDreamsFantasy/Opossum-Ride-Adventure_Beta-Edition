/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "../Types";
import { enforceAIOpossumBiometrics } from "../Biometrics";
import { AICharacter3D } from "./3-D";
import { AICharacter2D } from "./2-D";
import { AIAnimationPolygons } from "./Polygons";
import { AIAnimationPixelations } from "./Pixelations";
import { AIAnimationGeometry } from "./Geometry";
import { AIColorPalette } from "./Color_Palette";
import { AIAnimationsMovements } from "./Movements";
import { AIAnimationGeneral } from "./General";

export const AIAnimationParts: React.FC<{ data?: AIOpossum }> = ({ data }) => {
  const clamped = data ? enforceAIOpossumBiometrics(data) : null;
  return (
    <div
      className="ai-animation-parts"
      data-snout-length={clamped?.snoutLength || "Standard"}
      data-ear-size={clamped?.earSize || "Medium"}
      data-eyebrows={clamped?.eyebrows || "None"}
    />
  );
};

export const AICharacterAnimations: React.FC<{ data: AIOpossum }> = ({ data }) => {
  const clamped = enforceAIOpossumBiometrics(data);
  return (
    <div className="ai-character-animations">
      <AIAnimationGeneral data={clamped} />
      <AICharacter3D data={clamped} />
      <AICharacter2D data={clamped} />
      <AIAnimationParts data={clamped} />
      <AIAnimationPolygons data={clamped} />
      <AIAnimationPixelations data={clamped} />
      <AIAnimationGeometry data={clamped} />
      <AIColorPalette data={clamped} />
      <AIAnimationsMovements data={clamped} />
    </div>
  );
};
