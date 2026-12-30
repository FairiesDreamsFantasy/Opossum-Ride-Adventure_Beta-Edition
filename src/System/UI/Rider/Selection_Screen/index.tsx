/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React, { useState } from "react";
import { RiderCharacter } from "../../../../types";
import { RIDER_CHARACTERS } from "../../../../Characters/Riders";
import { RiderSelectionHeader } from "./Header";
import { RiderSelectionMain } from "./Main";
import { RiderSelectionFooter } from "./Footer";

interface RiderSelectionProps {
  onSelectRider: (rider: RiderCharacter) => void;
  onBack: () => void;
}

export const RiderSelection: React.FC<RiderSelectionProps> = ({
  onSelectRider,
  onBack,
}) => {
  const [selectedId, setSelectedId] = useState<string>(
    RIDER_CHARACTERS[0].id || RIDER_CHARACTERS[0].name.toLowerCase()
  );

  const handleSelect = (id: string) => {
    setSelectedId(id);
  };

  const handleNext = () => {
    const chosen =
      RIDER_CHARACTERS.find(
        (r) => (r.id || r.name.toLowerCase()) === selectedId
      ) || RIDER_CHARACTERS[0];
    onSelectRider(chosen);
  };

  return (
    <div
      className="min-h-dvh w-full bg-[#090514] text-green-400 font-sans flex flex-col px-4 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-8"
      id="Rider_Selection_Screen_Tea_Room"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col flex-grow">
        <RiderSelectionHeader onBack={onBack} />

        <RiderSelectionMain
          selectedId={selectedId}
          onSelect={handleSelect}
          onNext={handleNext}
        />

        <RiderSelectionFooter />
      </div>
    </div>
  );
};
