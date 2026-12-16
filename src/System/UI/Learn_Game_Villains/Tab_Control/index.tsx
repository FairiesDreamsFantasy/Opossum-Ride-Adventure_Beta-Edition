/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { playProceduralSound } from "../../../Sound/TTS";
import { Skull, Ghost, Zap, ShieldAlert, Award } from "lucide-react";

export type VillainCategory = "monkeys" | "moose" | "feral_pigs" | "poachers" | "shadow_phantoms";

interface VillainTabControlProps {
  activeTab: VillainCategory;
  onTabChange: (tab: VillainCategory) => void;
}

export const VillainTabControl: React.FC<VillainTabControlProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: "monkeys" as VillainCategory, label: "Malicious Monkeys", icon: Skull, color: "hover:border-red-400" },
    { id: "moose" as VillainCategory, label: "Balthazar & Gold Moose", icon: Award, color: "hover:border-amber-400" },
    { id: "feral_pigs" as VillainCategory, label: "Feral Pigs", icon: ShieldAlert, color: "hover:border-orange-400" },
    { id: "poachers" as VillainCategory, label: "Rival Poachers", icon: Zap, color: "hover:border-purple-400" },
    { id: "shadow_phantoms" as VillainCategory, label: "Shadow Phantoms", icon: Ghost, color: "hover:border-cyan-400" },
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
                ? "bg-red-500 text-black shadow-[0_0_15px_rgba(239,68,68,0.6)] border-2 border-red-300 scale-105"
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
