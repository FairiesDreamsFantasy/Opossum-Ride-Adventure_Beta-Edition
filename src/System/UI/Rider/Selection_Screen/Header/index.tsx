/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";

export interface RiderSelectionHeaderProps {
  onBack: () => void;
}

export const RiderSelectionHeader: React.FC<RiderSelectionHeaderProps> = ({
  onBack,
}) => {
  return (
    <header className="mb-5 border-b border-green-900/80 pb-3 flex items-center justify-between">
      <h1 className="text-lg sm:text-xl font-bold tracking-tight text-green-400">
        <button
          type="button"
          onClick={onBack}
          className="hover:text-green-300 transition-colors cursor-pointer whitespace-nowrap min-h-[40px] flex items-center"
        >
          Opossum Ride Adventure
        </button>
      </h1>
    </header>
  );
};
