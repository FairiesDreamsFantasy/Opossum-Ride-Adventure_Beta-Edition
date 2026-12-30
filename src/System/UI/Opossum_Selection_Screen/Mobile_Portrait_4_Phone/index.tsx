/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React, { useState, useRef } from "react";
import { OpossumCharacter, RiderCharacter } from "../../../../types";
import { ArrowLeft, Play, Volume2 } from "lucide-react";
import { ProceduralSoundSystem } from "../../../Sound";
import { triggerHapticFeedback } from "../../../Keyboards_and_Controllers/Touchscreen/General";
import { OPOSSUM_PALETTES, calculateMaxRiderHeight } from "../General";
import {
  CompactOpossumDefinition,
  ALL_COMPACT_OPOSSUMS_REGISTRY,
  COMPACT_RIDER_HEIGHT_LIMITS
} from "../../../Registry/Characters/Opossums/Compact";
import { CompactOpossumSelection } from "../Main/Compact";
import { AIGeneratedView } from "../Main/AI-Generated";
import { useOpossumAIState, AIOpossum } from "../General/AI_State";
import type { OpossumSelectionTabType } from "../Main/Tabs";

export interface MobilePortraitOpossumSelectionProps {
  opossums: OpossumCharacter[];
  selectedOpossum: OpossumCharacter;
  selectedRider?: RiderCharacter | null;
  onSelectOpossum: (opossum: OpossumCharacter) => void;
  onConfirm: (selectedEntity?: CompactOpossumDefinition | AIOpossum) => void;
  onBack: () => void;
  onTabChange?: (tab: OpossumSelectionTabType) => void;
  onCompactSelectionChange?: (opossum: CompactOpossumDefinition | null) => void;
  onAISelectionChange?: (opossum: AIOpossum | null) => void;
}

export const MobilePortraitOpossumSelection: React.FC<MobilePortraitOpossumSelectionProps> = ({
  opossums,
  selectedOpossum,
  selectedRider,
  onSelectOpossum,
  onConfirm,
  onBack,
  onTabChange,
  onCompactSelectionChange,
  onAISelectionChange
}) => {
  const { hasAnyKey, aiOpossumsEnabled } = useOpossumAIState();
  const [activeTab, setActiveTab] = useState<"grid" | "stats">("grid");
  const [categoryTab, setCategoryTab] = useState<OpossumSelectionTabType>("CRAFTED");
  const [selectedCompact, setSelectedCompact] = useState<CompactOpossumDefinition | null>(
    ALL_COMPACT_OPOSSUMS_REGISTRY[0] || null
  );
  const [selectedAI, setSelectedAI] = useState<AIOpossum | null>(null);
  const soundSystemRef = useRef(new ProceduralSoundSystem());

  const isShortRider = Boolean(
    selectedRider && (
      selectedRider.isCompactRider ||
      COMPACT_RIDER_HEIGHT_LIMITS.isRiderEligible(
        COMPACT_RIDER_HEIGHT_LIMITS.parseRiderHeightInches(selectedRider.height)
      )
    )
  );

  const switchCategoryTab = (next: OpossumSelectionTabType) => {
    triggerHapticFeedback(10);
    setCategoryTab(next);
    onTabChange?.(next);
  };

  const handleOpossumClick = (op: OpossumCharacter) => {
    triggerHapticFeedback(12);
    // Mandatory Rule: Do NOT call speakWords on item click
    onSelectOpossum(op);
  };

  const handleCompactSelect = (op: CompactOpossumDefinition) => {
    triggerHapticFeedback(12);
    setSelectedCompact(op);
    onCompactSelectionChange?.(op);
  };

  const handleAISelect = (op: AIOpossum) => {
    setSelectedAI(op);
    onAISelectionChange?.(op);
  };

  const handlePlayVoice = (e: React.MouseEvent, op: OpossumCharacter) => {
    e.stopPropagation();
    triggerHapticFeedback([10, 20]);
    soundSystemRef.current.playOpossumChatter(op.gender?.toLowerCase() === "male", op.id, op.playChatter);
  };

  const riderHeight = calculateMaxRiderHeight(selectedOpossum);

  const isCompactActive = categoryTab === "COMPACT";
  const isAIActive = categoryTab === "AI_GENERATED" || categoryTab === "GENERATE_OPOSSUM";
  const canConfirm =
    categoryTab === "CRAFTED"
      ? true
      : isCompactActive
        ? Boolean(selectedCompact)
        : Boolean(selectedAI);

  const confirmLabel =
    categoryTab === "CRAFTED"
      ? `Ride with ${selectedOpossum.name}`
      : isCompactActive
        ? `Ride with ${selectedCompact?.name || "Compact Opossum"}`
        : `Ride with ${selectedAI?.name || "AI Opossum"}`;

  const handleConfirmClick = () => {
    if (!canConfirm) return;
    triggerHapticFeedback([20, 50]);
    if (isCompactActive && selectedCompact) {
      onConfirm(selectedCompact);
    } else if (isAIActive && selectedAI) {
      onConfirm(selectedAI);
    } else {
      onConfirm();
    }
  };

  return (
    <div
      id="Mobile_Portrait_Opossum_Selection_Screen"
      className="fixed inset-0 w-full h-dvh bg-black text-green-400 font-sans flex flex-col justify-between overflow-hidden z-50"
    >
      {/* Top Header */}
      <header className="w-full px-3 py-2 bg-black border-b border-green-900/80 flex items-center justify-between gap-2 text-xs">
        <button
          type="button"
          id="Mobile_Opossum_Select_Back_Button"
          onClick={() => {
            triggerHapticFeedback(15);
            onBack();
          }}
          className="flex items-center gap-1.5 px-3 border border-green-800 bg-black text-green-300 active:bg-green-950 transition-colors font-semibold touch-manipulation min-h-[44px] whitespace-nowrap"
          aria-label="Go Back"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <h1 className="text-sm font-bold text-green-100 truncate text-center">
          Choose Opossum
        </h1>

        {categoryTab === "CRAFTED" ? (
          <button
            type="button"
            onClick={() => {
              triggerHapticFeedback(10);
              setActiveTab(activeTab === "grid" ? "stats" : "grid");
            }}
            className="px-3 border border-green-800 bg-black text-green-300 active:bg-green-950 transition-colors text-xs font-semibold touch-manipulation min-h-[44px] min-w-[52px] whitespace-nowrap"
            aria-label="Toggle View Mode"
          >
            {activeTab === "grid" ? "Info" : "List"}
          </button>
        ) : (
          <div className="min-w-[52px]" />
        )}
      </header>

      {/* Category Tab Strip */}
      <nav
        aria-label="Opossum Categories"
        className="w-full px-2 bg-black border-b border-green-900/60 flex items-center gap-1 overflow-x-auto text-xs"
      >
        <button
          type="button"
          onClick={() => switchCategoryTab("CRAFTED")}
          className={`flex-shrink-0 px-3 border-b-2 font-semibold touch-manipulation min-h-[44px] whitespace-nowrap transition-colors ${
            categoryTab === "CRAFTED"
              ? "border-green-400 text-green-200"
              : "border-transparent text-zinc-400"
          }`}
          aria-pressed={categoryTab === "CRAFTED"}
        >
          Crafted
        </button>

        {isShortRider && (
          <button
            type="button"
            onClick={() => switchCategoryTab("COMPACT")}
            className={`flex-shrink-0 px-3 border-b-2 font-semibold touch-manipulation min-h-[44px] whitespace-nowrap tabular-nums transition-colors ${
              categoryTab === "COMPACT"
                ? "border-amber-400 text-amber-200"
                : "border-transparent text-amber-400/80"
            }`}
            aria-pressed={categoryTab === "COMPACT"}
          >
            Compact ({ALL_COMPACT_OPOSSUMS_REGISTRY.length})
          </button>
        )}

        <button
          type="button"
          onClick={() => switchCategoryTab("AI_GENERATED")}
          className={`flex-shrink-0 px-3 border-b-2 font-semibold touch-manipulation min-h-[44px] whitespace-nowrap transition-colors ${
            categoryTab === "AI_GENERATED"
              ? "border-emerald-400 text-emerald-200"
              : "border-transparent text-zinc-400"
          }`}
          aria-pressed={categoryTab === "AI_GENERATED"}
        >
          AI Opossums
        </button>

        {hasAnyKey && aiOpossumsEnabled && (
          <button
            type="button"
            onClick={() => switchCategoryTab("GENERATE_OPOSSUM")}
            className={`flex-shrink-0 px-3 border-b-2 font-semibold touch-manipulation min-h-[44px] whitespace-nowrap transition-colors ${
              categoryTab === "GENERATE_OPOSSUM"
                ? "border-cyan-400 text-cyan-200"
                : "border-transparent text-zinc-400"
            }`}
            aria-pressed={categoryTab === "GENERATE_OPOSSUM"}
          >
            Generate
          </button>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 w-full overflow-y-auto px-3 py-2" role="main">
        {categoryTab === "COMPACT" ? (
          <CompactOpossumSelection
            selectedOpossumId={selectedCompact?.id}
            onSelectCompactOpossum={handleCompactSelect}
          />
        ) : isAIActive ? (
          <AIGeneratedView
            onAISelect={handleAISelect}
            mode={categoryTab === "GENERATE_OPOSSUM" ? "PROMPT" : "CATALOG"}
            onNavigateToPrompt={() => switchCategoryTab("GENERATE_OPOSSUM")}
            onNavigateToCatalog={() => switchCategoryTab("AI_GENERATED")}
          />
        ) : activeTab === "grid" ? (
          <div className="flex flex-col divide-y divide-green-950/90 border-b border-green-950/90">
            {opossums.map((op) => {
              const isSelected = op.id === selectedOpossum.id;
              const palette = op.gender === "Female" ? OPOSSUM_PALETTES.JILL : OPOSSUM_PALETTES.JACK;
              return (
                <div
                  key={op.id}
                  id={`Mobile_Opossum_Card_${op.id}`}
                  onClick={() => handleOpossumClick(op)}
                  className={`py-2.5 px-2 transition-colors flex items-center justify-between gap-2 cursor-pointer touch-manipulation min-h-[56px] border-l-2 ${
                    isSelected
                      ? "bg-green-950/40 border-l-green-400 text-green-100"
                      : "bg-black border-l-transparent text-zinc-300 active:bg-zinc-950"
                  }`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpossumClick(op);
                    }
                  }}
                  aria-pressed={isSelected}
                  aria-label={`${op.name}, gender ${op.gender}, ${op.color} fur, ${op.eyeColor} eyes`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-8 h-8 shrink-0 flex items-center justify-center font-bold text-xs border"
                      style={{
                        backgroundColor: palette.hex,
                        borderColor: isSelected ? "#4ade80" : "#27272a",
                        color: "#ffffff"
                      }}
                    >
                      {op.name.charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-green-200 truncate">
                        {op.name}
                      </div>
                      <div className="text-xs text-zinc-400 tabular-nums truncate">
                        {op.gender} · {op.width}&quot; W × {op.length}&quot; L
                      </div>
                    </div>
                  </div>

                  {/* Local Web Audio Vocal Preview Button */}
                  <button
                    type="button"
                    onClick={(e) => handlePlayVoice(e, op)}
                    className="shrink-0 bg-black active:bg-green-950 text-green-400 border border-green-800 touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label={`Listen to ${op.name}'s voice chatter`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          /* Detailed Specs View */
          <div className="py-2 text-xs space-y-4">
            <div className="flex items-baseline justify-between border-b border-green-900/80 pb-2 gap-3">
              <h2 className="text-base font-bold text-green-200">{selectedOpossum.name}</h2>
              <span className="text-xs text-green-400/90 shrink-0">
                {selectedOpossum.gender}
              </span>
            </div>

            <p className="text-zinc-300 leading-relaxed text-sm">{selectedOpossum.description}</p>

            <dl className="border-t border-green-900/60 divide-y divide-green-950/90 text-xs">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-400">Fur / Eyes</dt>
                <dd className="text-green-200 font-semibold text-right">{selectedOpossum.color} / {selectedOpossum.eyeColor}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-400">Physical size</dt>
                <dd className="text-green-200 font-semibold tabular-nums text-right">
                  {selectedOpossum.width}&quot; W × {selectedOpossum.length}&quot; L
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-400">Shoulder height</dt>
                <dd className="text-green-200 font-semibold tabular-nums text-right">{selectedOpossum.shoulderHeight}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-400">Max rider height</dt>
                <dd className="text-green-200 font-semibold tabular-nums text-right">{riderHeight.feet}&apos; {riderHeight.inches}&quot;</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={(e) => handlePlayVoice(e, selectedOpossum)}
              className="w-full py-3 px-4 bg-black active:bg-green-950 border border-green-800 text-green-300 flex items-center justify-center gap-2 font-bold touch-manipulation min-h-[44px]"
            >
              <Volume2 className="w-4 h-4" />
              <span>Preview Voice Chatter</span>
            </button>
          </div>
        )}
      </main>

      {/* Bottom Sticky Action Bar */}
      <footer className="w-full p-3 bg-black border-t border-green-900/80">
        <button
          type="button"
          id="Mobile_Opossum_Confirm_Ride_Button"
          disabled={!canConfirm}
          onClick={handleConfirmClick}
          className={`w-full py-3 px-4 font-extrabold text-sm flex items-center justify-center gap-2 transition-colors touch-manipulation min-h-[48px] ${
            canConfirm
              ? "bg-green-500 active:bg-green-400 text-black"
              : "bg-zinc-900 text-zinc-600 border border-zinc-800 cursor-not-allowed"
          }`}
        >
          <Play className="w-4 h-4 fill-current" />
          <span className="truncate">{confirmLabel}</span>
        </button>
      </footer>
    </div>
  );
};
