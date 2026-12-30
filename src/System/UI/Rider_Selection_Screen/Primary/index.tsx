/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";
import { RIDER_CHARACTERS } from "../../../../Characters/Riders";
import { PrimaryRiderSelectionGeneral } from "./General";

export * from "./General";

interface PrimaryRiderSelectionProps {
  selectedRiderId: string;
  onSelect: (id: string) => void;
}

export const PrimaryRiderSelection: React.FC<PrimaryRiderSelectionProps> = ({
  selectedRiderId,
  onSelect,
}) => {
  const riders = RIDER_CHARACTERS.filter(
    (r) => r.category === "primary" || !r.category
  );

  const handleRiderClick = (rider: any) => {
    const id = rider.id || rider.name.toLowerCase();
    onSelect(id);
  };

  // Build the 8x6 (48 slots) checked quilt grid
  const totalSlots = PrimaryRiderSelectionGeneral.gridDimensions.totalSlots;
  const gridCells = Array.from({ length: totalSlots }, (_, index) => {
    const row = Math.floor(index / 8);
    const col = index % 8;
    const isEvenCheck = (row + col) % 2 === 0;
    const rider = riders[index] || null;

    return {
      index,
      row,
      col,
      isEvenCheck,
      rider,
    };
  });

  return (
    <div className="w-full" id="Rider_Selection_Quilt_Container">
      <div
        className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-px bg-green-950/60 border border-green-900/70 w-full"
        id="Rider_Selection_8x6_Grid"
      >
        {gridCells.map(({ index, isEvenCheck, rider }) => {
          if (rider) {
            const riderId = rider.id || rider.name.toLowerCase();
            const isActive = selectedRiderId === riderId;
            return (
              <button
                type="button"
                key={riderId}
                onClick={() => handleRiderClick(rider)}
                aria-pressed={isActive}
                className={`cursor-pointer p-3 text-left transition-colors flex flex-col justify-between min-h-[84px] focus:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-green-400 ${
                  isActive
                    ? "bg-green-950/80 text-green-100 ring-1 ring-inset ring-green-400"
                    : isEvenCheck
                    ? "bg-[#090514] text-green-300/90 hover:bg-green-950/40 hover:text-green-100"
                    : "bg-[#120816] text-green-300/90 hover:bg-green-950/40 hover:text-green-100"
                }`}
              >
                <span className="font-bold text-sm leading-snug truncate w-full">
                  {rider.name}
                </span>
                <div className="mt-1 space-y-0.5 min-w-0">
                  <div className="text-xs text-green-400/90 tabular-nums truncate">
                    {rider.height}
                  </div>
                  <div className="text-[11px] text-green-600/90 truncate">
                    {rider.heritage || rider.outfit}
                  </div>
                </div>
              </button>
            );
          }

          // Checked quilt tiles preserved on desktop for the full 8x6 layout, hidden on narrow phones to prevent empty scroll
          return (
            <div
              key={`quilt-tile-${index}`}
              aria-hidden="true"
              className={`hidden md:block min-h-[84px] ${
                isEvenCheck ? "bg-[#090514]/80" : "bg-[#120816]/60"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
