/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { playProceduralSound } from "../../../Sound/TTS";
import { Flower2, Mountain, Sparkles, Sprout, Compass } from "lucide-react";

export type ArenaCategory = "gardens" | "caves" | "temples" | "crop_fields" | "wilderness";

interface TabControlProps {
  activeTab: ArenaCategory;
  onTabChange: (tab: ArenaCategory) => void;
}

export const ArenaTabControl: React.FC<TabControlProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: "gardens" as ArenaCategory, label: "Gardens & Mazes", icon: Flower2, color: "hover:border-emerald-400" },
    { id: "caves" as ArenaCategory, label: "Caves & Mines", icon: Mountain, color: "hover:border-amber-400" },
    { id: "temples" as ArenaCategory, label: "Temples & Shrines", icon: Sparkles, color: "hover:border-yellow-400" },
    { id: "crop_fields" as ArenaCategory, label: "Crop & Vegetable Fields", icon: Sprout, color: "hover:border-green-400" },
    { id: "wilderness" as ArenaCategory, label: "Wilderness & Plains", icon: Compass, color: "hover:border-sky-400" },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
      {tabs.map((tab) => {
        const IconComponent = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => {
              playProceduralSound("tick");
              onTabChange(tab.id);
            }}
            className={`cursor-pointer px-4 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 min-h-[44px] ${
              isActive
                ? "bg-amber-400 text-zinc-950 shadow-[0_0_15px_rgba(251,191,36,0.6)] border-2 border-amber-300 scale-105"
                : "bg-zinc-900/90 text-zinc-300 hover:text-white border border-zinc-700/80 hover:bg-zinc-800"
            }`}
          >
            <IconComponent className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
