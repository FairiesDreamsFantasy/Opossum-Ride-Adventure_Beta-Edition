/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";

export * from "./General";

interface RiderTabControlProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const RiderTabControl: React.FC<RiderTabControlProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="flex items-center mb-4 border-b border-green-900/70 w-full gap-x-2">
      <button
        type="button"
        onClick={() => onTabChange("Primary")}
        aria-pressed={activeTab === "Primary"}
        className={`px-4 py-2.5 min-h-[44px] border-b-2 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap ${
          activeTab === "Primary"
            ? "border-green-400 text-green-200"
            : "border-transparent text-zinc-400 hover:text-green-200"
        }`}
      >
        Primary
      </button>
    </div>
  );
};
