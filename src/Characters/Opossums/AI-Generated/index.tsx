/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "./Types";
import { enforceAIOpossumBiometrics } from "./Biometrics";
import { AICharacterGeneral } from "./General";
import { AICharacterAccessories } from "./Accessories";
import { AICharacterAnimations } from "./Animations";

export * from "./Types";
export * from "./Biometrics";
export * from "./ColorPalette";
export * from "./Drawing";

export const AIGeneratedOpossumRenderer: React.FC<{ data: AIOpossum }> = ({ data }) => {
  const clamped = enforceAIOpossumBiometrics(data);
  return (
    <div className="ai-generated-opossum-renderer">
      <AICharacterGeneral data={clamped} />
      <AICharacterAccessories data={clamped} />
      <AICharacterAnimations data={clamped} />
    </div>
  );
};
