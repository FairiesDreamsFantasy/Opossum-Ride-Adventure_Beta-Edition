/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React, { useState, useRef, useEffect } from "react";
import { OpossumId, OpossumCharacter } from "../../../types";
import { OPOSSUM_CHARACTERS } from "../../../Characters/Opossums";
import { ProceduralSoundSystem } from "../../Sound";
import { OpossumSelectionHeader } from "./Header";
import { OpossumSelectionMain } from "./Main";
import type { OpossumSelectionTabType } from "./Main/Tabs";
import { CompactOpossumDefinition, ALL_COMPACT_OPOSSUMS_REGISTRY } from "../../Registry/Characters/Opossums/Compact";
import { OpossumSelectionFooter } from "./Footer";
import { MobilePortraitOpossumSelection } from "./Mobile_Portrait_4_Phone";
import { useMobilePortraitPhone } from "../../Keyboards_and_Controllers/Device_Detection";
import { ScreenReader } from "../../Accessibility/ScreenReader";

import { convertAItoCharacter } from "../../../utils/ai-conversion";
import { convertCompactToCharacter } from "../../../Characters/Opossums/Generic";

import { FAIRY_RIDER } from "../../../Characters/Riders";
import { InGameAccessibility } from "../../AI/In-Game/Category/Accessibility";

import type { AIOpossum } from "./General/AI_State";

export * from "./Mobile_Portrait_4_Phone";

interface OpossumSelectionScreenProps {
  onSelectOpossum: (opossum: OpossumCharacter) => void;
  onBack: () => void;
  selectedRider?: import("../../../types").RiderCharacter | null;
}

export const OpossumSelection: React.FC<OpossumSelectionScreenProps> = ({
  onSelectOpossum,
  onBack,
  selectedRider,
}) => {
  const [selectedId, setSelectedId] = useState<OpossumId>(OpossumId.MELISSA);
  const [activeTab, setActiveTab] = useState<OpossumSelectionTabType>("CRAFTED");
  const [selectedCompact, setSelectedCompact] = useState<CompactOpossumDefinition | null>(
    ALL_COMPACT_OPOSSUMS_REGISTRY[0] || null
  );
  const [selectedAI, setSelectedAI] = useState<AIOpossum | null>(null);
  const soundSystemRef = useRef<ProceduralSoundSystem | null>(null);
  const getSoundSystem = () => {
    if (!soundSystemRef.current) {
      soundSystemRef.current = new ProceduralSoundSystem();
    }
    return soundSystemRef.current;
  };
  const { isMobilePortraitPhone } = useMobilePortraitPhone();
  
  const currentOpossum = OPOSSUM_CHARACTERS.find((o) => o.id === selectedId) || OPOSSUM_CHARACTERS[0];

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      // Prevent triggering if inside input elements
      const targetTag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (targetTag === "input" || targetTag === "textarea") return;

      if (e.key === "R" || (e.key === "r" && e.shiftKey)) {
        const rider = selectedRider || FAIRY_RIDER;
        const spoken = InGameAccessibility.Narration.compileRiderPersonProfile(rider);
        ScreenReader.announceText(spoken, "USER_COMMAND");
      } else if (e.key === "r" || e.code === "KeyR") {
        const targetOpossum =
          activeTab === "COMPACT" && selectedCompact
            ? convertCompactToCharacter(selectedCompact)
            : (activeTab === "AI_GENERATED" || activeTab === "GENERATE_OPOSSUM") && selectedAI
            ? convertAItoCharacter(selectedAI)
            : currentOpossum;
        const spokenText = InGameAccessibility.Narration.compileSelectionOpossumProfile(targetOpossum);
        ScreenReader.announceText(spokenText, "USER_COMMAND");
      }
    };

    window.addEventListener("keydown", handleKeydown);
    return () => {
      window.removeEventListener("keydown", handleKeydown);
    };
  }, [currentOpossum, selectedRider, activeTab, selectedCompact, selectedAI]);

  const handleSelect = (id: OpossumId) => {
    setSelectedId(id);
    const chosen = OPOSSUM_CHARACTERS.find((o) => o.id === id);
    const chosenGender = String(chosen?.gender || "").toLowerCase();
    const isMale = chosenGender === "male" || chosenGender === "jack";
    if (chosen) {
      getSoundSystem().playOpossumChatter(isMale, id, chosen.playChatter);
    } else {
      getSoundSystem().playOpossumChatter(false, id);
    }
  };

  const handleStart = (selectedEntity?: any) => {
    if (selectedEntity) {
      if (selectedEntity.category === "compact" || selectedEntity.outerEarColor) {
        const converted = convertCompactToCharacter(selectedEntity);
        onSelectOpossum(converted);
      } else {
        const converted = convertAItoCharacter(selectedEntity);
        onSelectOpossum(converted);
      }
    } else {
      const currentGender = String(currentOpossum.gender || "").toLowerCase();
      const isMale = currentGender === "male" || currentGender === "jack";
      getSoundSystem().playOpossumChatter(isMale, currentOpossum.id, currentOpossum.playChatter);
      onSelectOpossum(currentOpossum);
    }
  };

  // Dedicated Mobile Portrait Phone layout: Exclusive for mobile phones held vertically
  if (isMobilePortraitPhone) {
    return (
      <MobilePortraitOpossumSelection
        opossums={OPOSSUM_CHARACTERS}
        selectedOpossum={currentOpossum}
        selectedRider={selectedRider}
        onSelectOpossum={(op) => {
          setSelectedId(op.id as OpossumId);
        }}
        onConfirm={(selectedEntity) => {
          handleStart(selectedEntity);
        }}
        onBack={onBack}
        onTabChange={setActiveTab}
        onCompactSelectionChange={setSelectedCompact}
        onAISelectionChange={setSelectedAI}
      />
    );
  }

  return (
    <div className="min-h-dvh w-full bg-black text-green-400 font-sans flex flex-col px-4 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-8">
      <div className="w-full max-w-7xl mx-auto flex flex-col flex-grow">
        <OpossumSelectionHeader onBack={onBack} />

        <div className="mb-4 sm:mb-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-green-300 tracking-tight">
            Pick An Opossum To Ride
          </h2>
          <p className="text-green-400/80 text-sm sm:text-base mt-1 leading-relaxed">
            Each opossum is unique, so... choose wisely.
          </p>
        </div>

        <OpossumSelectionMain
          selectedId={selectedId}
          currentOpossum={currentOpossum}
          onSelect={handleSelect}
          onStart={handleStart}
          onBack={onBack}
          selectedRider={selectedRider}
          onTabChange={setActiveTab}
          onCompactSelectionChange={setSelectedCompact}
          onAISelectionChange={setSelectedAI}
        />

        <OpossumSelectionFooter />
      </div>
    </div>
  );
};
