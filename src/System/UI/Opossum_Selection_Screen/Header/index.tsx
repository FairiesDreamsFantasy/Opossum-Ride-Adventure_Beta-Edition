import React from "react";

export interface OpossumSelectionHeaderProps {
  onBack?: () => void;
}

export const OpossumSelectionHeader: React.FC<OpossumSelectionHeaderProps> = ({ onBack }) => {
  return (
    <header className="mb-5 flex justify-between items-center border-b border-green-900/80 pb-3">
      <h1 className="text-lg sm:text-xl font-bold text-green-400 tracking-tight">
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
