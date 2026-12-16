/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "../Types";
import { enforceAIOpossumBiometrics } from "../Biometrics";

export interface AccessoryRenderPlan {
  hasFreeTierJackRibbon: boolean;
  neckRibbonColor: string;
  hasJewellery: boolean;
  accessories: string[];
  mountOffsetInches: { neckY: number; earAnchorOffset: number };
}

export function resolveAccessoryRenderPlan(data: AIOpossum): AccessoryRenderPlan {
  const clamped = enforceAIOpossumBiometrics(data);
  const isFreeJack = clamped.sex === "Jack" && !clamped.isPaid;
  const accessories = isFreeJack
    ? []
    : (clamped.accessories || []).filter((item) => typeof item === "string" && item.trim().length > 0);
  const neckRibbonColor = isFreeJack ? "Multi-colored" : (clamped.neckRibbonColor || "None");
  const shoulder = clamped.shoulderHeightInches || 60;

  return {
    hasFreeTierJackRibbon: neckRibbonColor === "Multi-colored",
    neckRibbonColor,
    hasJewellery: isFreeJack ? false : Boolean(clamped.hasJewellery || accessories.length > 0),
    accessories,
    mountOffsetInches: {
      neckY: Number((shoulder * 0.72).toFixed(2)),
      earAnchorOffset: Number(((clamped.headWidthInches || 36) * 0.28).toFixed(2))
    }
  };
}

export const AICharacterAccessories: React.FC<{ data: AIOpossum }> = ({ data }) => {
  const plan = resolveAccessoryRenderPlan(data);
  return (
    <div
      className="ai-character-accessories"
      data-ribbon={plan.neckRibbonColor}
      data-jewellery={String(plan.hasJewellery)}
      data-accessories={plan.accessories.join(", ") || "None"}
    />
  );
};
