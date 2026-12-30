/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React, { useState } from "react";
import { RiderTabControl } from "../../../Rider_Selection_Screen/Tab_Control";
import { PrimaryRiderSelection } from "../../../Rider_Selection_Screen/Primary";
import { RIDER_CHARACTERS } from "../../../../../Characters/Riders";

interface RiderSelectionMainProps {
  selectedId: string;
  onSelect: (id: string) => void;
  onNext: () => void;
}

export const RiderSelectionMain: React.FC<RiderSelectionMainProps> = ({
  selectedId,
  onSelect,
  onNext,
}) => {
  const [activeTab, setActiveTab] = useState("Primary");
  const currentRider =
    RIDER_CHARACTERS.find(
      (r) => (r.id || r.name.toLowerCase()) === selectedId
    ) || RIDER_CHARACTERS[0];

  return (
    <main className="flex-grow flex flex-col w-full">
      <div className="mb-4 sm:mb-5">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-green-300 tracking-tight">
          Choose A Rider
        </h2>
        <p className="text-sm sm:text-base text-green-400/80 mt-1 leading-relaxed">
          Each rider varies from size to size. Each rider is unique.
        </p>
      </div>

      {/* Tab Controls */}
      <RiderTabControl activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Rider Selection 8x6 Grid with Checked Quilt Design */}
      {activeTab === "Primary" && (
        <PrimaryRiderSelection
          selectedRiderId={selectedId}
          onSelect={onSelect}
        />
      )}

      {/* Rider Description Section */}
      <section className="w-full mt-6 pt-5 border-t border-green-900/70">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="flex-grow min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-green-300 tracking-tight mb-3">
              Rider Description
            </h2>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-green-900/50 text-sm">
              <div className="flex justify-between gap-3 border-b border-green-900/40 py-2.5">
                <dt className="text-green-500/80 text-xs shrink-0">Name</dt>
                <dd className="text-green-100 font-bold text-right truncate">{currentRider.name}</dd>
              </div>

              <div className="flex justify-between gap-3 border-b border-green-900/40 py-2.5">
                <dt className="text-green-500/80 text-xs shrink-0">Height</dt>
                <dd className="text-green-200 tabular-nums text-right">{currentRider.height}</dd>
              </div>

              <div className="flex justify-between gap-3 border-b border-green-900/40 py-2.5">
                <dt className="text-green-500/80 text-xs shrink-0">Ethnicity</dt>
                <dd className="text-green-200 text-right">{currentRider.ethnicity}</dd>
              </div>

              <div className="flex justify-between gap-3 border-b border-green-900/40 py-2.5">
                <dt className="text-green-500/80 text-xs shrink-0">Heritage / Faith</dt>
                <dd className="text-green-200 text-right">
                  {currentRider.heritage || "Rider"}
                </dd>
              </div>

              <div className="flex justify-between gap-3 border-b border-green-900/40 py-2.5">
                <dt className="text-green-500/80 text-xs shrink-0">Hair</dt>
                <dd className="text-green-200 text-right">{currentRider.hair}</dd>
              </div>

              <div className="flex justify-between gap-3 border-b border-green-900/40 py-2.5">
                <dt className="text-green-500/80 text-xs shrink-0">Footwear</dt>
                <dd className="text-green-200 text-right">{currentRider.shoes}</dd>
              </div>

              <div className="flex justify-between gap-3 border-b border-green-900/40 py-2.5 sm:col-span-2 lg:col-span-3">
                <dt className="text-green-500/80 text-xs shrink-0">Outfit</dt>
                <dd className="text-green-200 text-right">{currentRider.outfit}</dd>
              </div>
            </dl>
          </div>

          {/* Next Confirmation Button */}
          <div className="w-full lg:w-52 shrink-0">
            <button
              type="button"
              onClick={onNext}
              className="w-full py-3.5 px-8 min-h-[48px] bg-green-500 hover:bg-green-400 text-black font-extrabold text-base transition-colors cursor-pointer text-center whitespace-nowrap"
            >
              Next &gt;
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
