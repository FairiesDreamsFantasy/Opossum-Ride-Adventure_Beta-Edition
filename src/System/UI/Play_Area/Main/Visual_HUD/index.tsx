/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";
import { OpossumCharacter, RiderCharacter, GameLevel } from "../../../../../types";
import { PlaceResolver } from "../../../../Engine/Resolver";

interface VisualHUDProps {
  showVisualHUD: boolean;
  defaultRider: RiderCharacter;
  selectedOpossum: OpossumCharacter;
  currentLevel: GameLevel;
  largeText?: boolean;
}

/**
 * VisualHUD Component
 * Displays overlay information for the player and opossum status.
 * Protected against arbitrary changes.
 */
export const VisualHUD: React.FC<VisualHUDProps> = ({
  showVisualHUD,
  defaultRider,
  selectedOpossum,
  currentLevel,
  largeText = false
}) => {
  if (!showVisualHUD) return null;

  const currentPlace = PlaceResolver.resolvePlace(currentLevel.placeId, currentLevel.name);
  const displaySurface = currentLevel.surfaceType || currentPlace.surfaceType;
  const fontClass = largeText ? "text-xs md:text-sm font-bold" : "text-[10px]";

  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 flex flex-col sm:flex-row sm:justify-between gap-1 px-2.5 py-2 bg-gradient-to-b from-black/75 to-transparent font-mono text-green-300 ${fontClass}`}>
      <div className="text-left leading-snug truncate">
        <span>Rider: {defaultRider.name || "Unnamed"} ({defaultRider.height})</span>
        <span aria-hidden="true" className="mx-1.5 text-green-700">·</span>
        <span>{selectedOpossum.name} ({selectedOpossum.gender})</span>
        <span aria-hidden="true" className="mx-1.5 text-green-700">·</span>
        <span>{selectedOpossum.headOrientation}</span>
      </div>

      <div className="text-left sm:text-right leading-snug truncate text-green-400">
        <span>{currentPlace.name}</span>
        <span aria-hidden="true" className="mx-1.5 text-green-700">·</span>
        <span>{displaySurface}</span>
      </div>
    </div>
  );
};
