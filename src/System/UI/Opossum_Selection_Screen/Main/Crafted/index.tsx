import React from "react";
import { OpossumId } from "../../../../../types";
import { OPOSSUM_CHARACTERS } from "../../../../../Characters/Opossums";
import { OPOSSUM_PALETTES } from "../../General";

interface OpossumSelectionCraftedProps {
  selectedId: OpossumId;
  onSelect: (id: OpossumId) => void;
  characters?: typeof OPOSSUM_CHARACTERS;
}

export const OpossumSelectionCrafted: React.FC<OpossumSelectionCraftedProps> = ({ 
  selectedId, 
  onSelect,
  characters = OPOSSUM_CHARACTERS
}) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2" id="Opossum_Selection_Grid">
      {characters.map((v) => {
        const isFemale = v.gender === "Female";
        const palette = isFemale ? OPOSSUM_PALETTES.JILL : OPOSSUM_PALETTES.JACK;
        const isActive = selectedId === v.id;

        const stateClass = isActive
          ? isFemale
            ? "bg-green-950/60 border-green-400 text-green-100"
            : "bg-blue-950/60 border-blue-400 text-blue-100"
          : isFemale
            ? "bg-black border-green-900/60 text-green-300/85 hover:border-green-500/70 hover:text-green-200"
            : "bg-black border-blue-900/60 text-blue-300/85 hover:border-blue-500/70 hover:text-blue-200";

        const metaClass = isFemale ? "text-green-400/80" : "text-blue-400/80";

        return (
          <button
            type="button"
            key={v.id}
            onClick={() => onSelect(v.id as OpossumId)}
            aria-pressed={isActive}
            data-palette={palette.primary}
            className={`cursor-pointer border px-3 py-2.5 min-h-[68px] text-left transition-colors flex flex-col justify-between focus:outline-none focus-visible:ring-1 ${
              isFemale ? "focus-visible:ring-green-400" : "focus-visible:ring-blue-400"
            } ${stateClass}`}
          >
            <div className="flex items-baseline justify-between gap-2 w-full">
              <span className="font-bold text-sm truncate">{v.name}</span>
              <span className={`text-[11px] shrink-0 ${metaClass}`}>
                {v.gender}
              </span>
            </div>
            <div className={`text-xs tabular-nums mt-0.5 ${metaClass}`}>
              {v.width} W × {v.length} L
            </div>
            <div className="text-[11px] text-zinc-400 truncate mt-0.5">
              {v.color} fur, {v.eyeColor} eyes
            </div>
          </button>
        );
      })}
    </div>
  );
};
