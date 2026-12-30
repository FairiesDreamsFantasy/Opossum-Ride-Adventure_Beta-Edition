import React from "react";

export type OpossumSelectionTabType = "CRAFTED" | "COMPACT" | "AI_GENERATED" | "GENERATE_OPOSSUM";

interface OpossumSelectionTabsProps {
  activeTab: OpossumSelectionTabType;
  onTabChange: (tab: OpossumSelectionTabType) => void;
  showAITab: boolean;
  showCompactTab: boolean;
  compactCount: number;
}

export const OpossumSelectionTabs: React.FC<OpossumSelectionTabsProps> = ({ 
  activeTab, 
  onTabChange,
  showAITab,
  showCompactTab,
  compactCount
}) => {
  return (
    <div
      id="Tab_Bar"
      title="Opossum Preferences"
      className="flex flex-wrap items-center border-b border-green-900/80 w-full gap-x-1"
    >
      <button
        type="button"
        onClick={() => onTabChange("CRAFTED")}
        aria-pressed={activeTab === "CRAFTED"}
        className={`px-3.5 py-2.5 min-h-[44px] border-b-2 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-1 focus-visible:ring-green-400 ${
          activeTab === "CRAFTED"
            ? "border-green-400 text-green-200"
            : "border-transparent text-zinc-400 hover:text-zinc-200"
        }`}
        aria-live="off"
      >
        Crafted By Fairies Dreams &amp; Fantasy
      </button>

      {showCompactTab && (
        <button
          type="button"
          onClick={() => onTabChange("COMPACT")}
          aria-pressed={activeTab === "COMPACT"}
          className={`px-3.5 py-2.5 min-h-[44px] border-b-2 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-400 flex items-center gap-1.5 ${
            activeTab === "COMPACT"
              ? "border-amber-400 text-amber-200"
              : "border-transparent text-zinc-400 hover:text-amber-200"
          }`}
          aria-live="off"
        >
          <span>Compact Steeds (≤ 4&apos;4.44&quot; Riders)</span>
          <span className="text-xs text-amber-400/90 tabular-nums">({compactCount})</span>
        </button>
      )}

      {showAITab && (
        <>
          <button
            type="button"
            onClick={() => onTabChange("AI_GENERATED")}
            aria-pressed={activeTab === "AI_GENERATED"}
            className={`px-3.5 py-2.5 min-h-[44px] border-b-2 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-1 focus-visible:ring-blue-400 ${
              activeTab === "AI_GENERATED"
                ? "border-blue-400 text-blue-200"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
            aria-live="off"
          >
            AI Opossums
          </button>
          <button
            type="button"
            id="Generate_Opossum_Tab"
            onClick={() => onTabChange("GENERATE_OPOSSUM")}
            aria-pressed={activeTab === "GENERATE_OPOSSUM"}
            className={`px-3.5 py-2.5 min-h-[44px] border-b-2 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400 ${
              activeTab === "GENERATE_OPOSSUM"
                ? "border-emerald-400 text-emerald-200"
                : "border-transparent text-zinc-400 hover:text-emerald-200"
            }`}
            aria-live="off"
          >
            Generate Opossum
          </button>
        </>
      )}
    </div>
  );
};
