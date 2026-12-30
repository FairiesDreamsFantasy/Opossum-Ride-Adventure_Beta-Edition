/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React, { useState } from "react";
import { 
  ALL_COMPACT_OPOSSUMS_REGISTRY, 
  CRAFTED_COMPACT_DEFINITIONS,
  CompactOpossumDefinition 
} from "../../../../Registry/Characters/Opossums/Compact";
import { COMPACT_CRAFTED_OPOSSUMS_REGISTRY } from "../../../../Registry/Characters/Opossums/Compact/Crafted";
import { playCompactOpossumSound } from "../../../../Sound/SFX/Category/Opossum/Compact";
import { getSharedAudioContext } from "../../../../Sound/TTS";

interface CompactOpossumSelectionProps {
  selectedOpossumId?: string;
  onSelectCompactOpossum: (opossum: CompactOpossumDefinition) => void;
}

export const CompactOpossumSelection: React.FC<CompactOpossumSelectionProps> = ({
  selectedOpossumId,
  onSelectCompactOpossum
}) => {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredList = ALL_COMPACT_OPOSSUMS_REGISTRY.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.colorName.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;
    if (activeFilter === "all") return true;
    if (activeFilter === "crafted") return Boolean(item.isCrafted);
    if (activeFilter === "black_ears") return item.outerEarColor === "#1A1A1A" || item.outerEarColor.startsWith("#1");
    if (activeFilter === "cream_ears") return item.outerEarColor === "#FFFDD0" || item.outerEarColor.startsWith("#F");
    const ORANGE_EAR_HEXES = new Set([
      "#EA580C",
      "#FF7518",
      "#F97316",
      "#FB923C",
      "#F58231",
      "#F49F1C"
    ]);
    if (activeFilter === "orange_ears") {
      const earUpper = item.outerEarColor.toUpperCase();
      return (
        ORANGE_EAR_HEXES.has(earUpper) ||
        earUpper === "ORANGE" ||
        item.name.toLowerCase().includes("orange outer ears")
      );
    }
    return true;
  });

  const handleSelect = (opossum: CompactOpossumDefinition) => {
    const crafted = COMPACT_CRAFTED_OPOSSUMS_REGISTRY[opossum.id as keyof typeof COMPACT_CRAFTED_OPOSSUMS_REGISTRY];
    if (crafted && crafted.playChatter) {
      const ctx = getSharedAudioContext();
      if (ctx) {
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }
        crafted.playChatter(ctx, false, ctx.destination);
      } else {
        playCompactOpossumSound("snuffle");
      }
    } else {
      playCompactOpossumSound("snuffle");
    }
    onSelectCompactOpossum(opossum);
  };

  const formatHeightBadge = (op: CompactOpossumDefinition) => {
    const sexLabel = op.sex || (op.gender === "Male" ? "Jack" : "Jill");
    if (op.shoulderHeightInches) {
      const feet = Math.floor(op.shoulderHeightInches / 12);
      const inches = op.shoulderHeightInches % 12;
      const inchStr = inches === 0 ? "0\"" : (inches % 1 === 0 ? `${inches}"` : `${inches.toFixed(1)}"`);
      return `${sexLabel} • ${feet}'${inchStr}`;
    }
    return `${sexLabel} • 3'0"`;
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Header & Filter Controls */}
      <div className="flex flex-col gap-3 pb-3 border-b border-stone-800">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="text-base sm:text-lg font-bold text-amber-300">
            Compact Opossums <span className="tabular-nums text-amber-400/90">({ALL_COMPACT_OPOSSUMS_REGISTRY.length})</span>
          </h3>
          <span className="text-xs text-amber-200/80 tabular-nums">
            Scaled for riders up to 4&apos;4.44&quot;
          </span>
        </div>
        <p className="text-xs text-stone-400 leading-relaxed">
          Perched-forward aerodynamic posture &amp; high-cadence strides. Calibrated for shorter riders up to 4 feet and 4.44 inches tall (Sean White &amp; George Blake).
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
          <input
            type="text"
            placeholder="Search steeds..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-2 min-h-[40px] text-sm bg-black border border-stone-700 text-stone-200 placeholder:text-stone-500 focus:outline-none focus:border-amber-400 w-full sm:w-48"
          />
          <div className="flex flex-wrap items-center gap-1 text-xs">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              aria-pressed={activeFilter === "all"}
              className={`px-2.5 py-2 min-h-[40px] border-b-2 transition-colors cursor-pointer ${
                activeFilter === "all"
                  ? "border-amber-400 text-amber-200 font-semibold"
                  : "border-transparent text-stone-400 hover:text-stone-200"
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("crafted")}
              aria-pressed={activeFilter === "crafted"}
              className={`px-2.5 py-2 min-h-[40px] border-b-2 transition-colors cursor-pointer tabular-nums ${
                activeFilter === "crafted"
                  ? "border-amber-400 text-amber-200 font-semibold"
                  : "border-transparent text-amber-400/80 hover:text-amber-200"
              }`}
            >
              Crafted ({CRAFTED_COMPACT_DEFINITIONS.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("black_ears")}
              aria-pressed={activeFilter === "black_ears"}
              className={`px-2.5 py-2 min-h-[40px] border-b-2 transition-colors cursor-pointer ${
                activeFilter === "black_ears"
                  ? "border-amber-400 text-amber-200 font-semibold"
                  : "border-transparent text-stone-400 hover:text-stone-200"
              }`}
            >
              Black Ears
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("cream_ears")}
              aria-pressed={activeFilter === "cream_ears"}
              className={`px-2.5 py-2 min-h-[40px] border-b-2 transition-colors cursor-pointer ${
                activeFilter === "cream_ears"
                  ? "border-amber-400 text-amber-200 font-semibold"
                  : "border-transparent text-stone-400 hover:text-stone-200"
              }`}
            >
              Cream Ears
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Compact Opossums */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-[52dvh] overflow-y-auto pr-1">
        {filteredList.map((op) => {
          const isSelected = selectedOpossumId === op.id;
          return (
            <button
              type="button"
              key={op.id}
              onClick={() => handleSelect(op)}
              aria-pressed={isSelected}
              className={`group relative px-2.5 py-3 border flex flex-col items-center justify-between text-center transition-colors cursor-pointer min-h-[112px] ${
                isSelected
                  ? "bg-amber-950/60 border-amber-400 text-amber-100"
                  : op.isCrafted
                    ? "bg-amber-950/20 border-amber-800/70 hover:border-amber-500 text-amber-100"
                    : "bg-black border-stone-800 hover:border-stone-600 text-stone-200"
              }`}
            >
              {op.isCrafted && (
                <span className="absolute top-1 left-1.5 text-amber-400 font-bold text-[10px] tracking-wide">
                  Crafted
                </span>
              )}

              {/* Steed Visual Avatar Preview */}
              <div 
                className="relative w-12 h-12 rounded-full flex items-center justify-center mb-2 mt-2 border border-stone-700 overflow-hidden"
                style={{ backgroundColor: op.bodyFurColor }}
              >
                {/* Visual patterns for crafted steeds */}
                {op.id === "drake_kone_reynolds" && (
                  <div className="absolute inset-0 flex justify-center items-center gap-0.5 opacity-80 pointer-events-none">
                    <span className="w-0.5 h-10 bg-slate-200 border-x border-black/40" />
                    <span className="w-0.5 h-12 bg-slate-200 border-x border-black/40" />
                    <span className="w-0.5 h-10 bg-slate-200 border-x border-black/40" />
                  </div>
                )}
                {op.id === "rudy_kone_reynolds" && (
                  <div className="absolute inset-0 flex justify-center items-center gap-1 opacity-90 pointer-events-none">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-950 border border-black" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-950 border border-black" />
                  </div>
                )}
                {op.id === "ivan_opossum" && (
                  <div className="absolute inset-0 flex justify-evenly items-center px-1 opacity-85 pointer-events-none">
                    {Array.from({ length: 12 }).map((_, idx) => (
                      <span key={idx} className="w-[1px] h-11 bg-[#5C3D2E]" />
                    ))}
                  </div>
                )}
                {op.id === "isaac_opossum" && (
                  <div className="absolute inset-0 flex justify-evenly items-center px-1.5 opacity-90 pointer-events-none">
                    {Array.from({ length: 8 }).map((_, idx) => (
                      <span key={idx} className="w-[1.5px] h-11 bg-[#3E2723]" />
                    ))}
                  </div>
                )}

                {/* Outer Ears Visual representation */}
                <div
                  className="absolute -top-1 -left-1 w-4 h-4 rounded-full border border-black/30"
                  style={{ backgroundColor: op.outerEarColor }}
                />
                <div
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full border border-black/30"
                  style={{ backgroundColor: op.outerEarColor }}
                />
                {/* Snout Silhouette */}
                <div
                  className="w-3.5 h-3.5 rounded-full border border-pink-400/40 mt-4"
                  style={{ backgroundColor: op.noseColor }}
                />
              </div>

              <div className="w-full">
                <span className={`block text-xs font-semibold truncate w-full ${op.isCrafted ? "text-amber-200 font-bold" : "text-stone-100"}`} title={op.name}>
                  {op.name}
                </span>
                <span className="block text-[11px] text-amber-300/80 tabular-nums mt-0.5">
                  {formatHeightBadge(op)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CompactOpossumSelection;
