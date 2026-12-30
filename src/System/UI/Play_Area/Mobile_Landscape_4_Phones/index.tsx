/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React, { useState } from "react";
import { OpossumCharacter, RiderCharacter, GameLevel } from "../../../../types";
import { NIGHT_SKY_AMBER_SPECS } from "./General";
import { LandscapeGameView, LandscapeLeftDeck, LandscapeRightDeck, LandscapeHUD } from "./Main";
import { Eye, EyeOff } from "lucide-react";

export interface MobileLandscape4PhonesProps {
  selectedOpossum: OpossumCharacter;
  defaultRider: RiderCharacter;
  onExitGame: () => void;
  currentLevelId: number;
  currentLevel: GameLevel;
  playerZ: number;
  score: number;
  ticksEaten: number;
  Measured_Distance_Value: (meters: number) => string;
  getEdibleItemName: (levelId: number) => string;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  isPlaying: boolean;
  onTogglePlayPause: () => void;
  onOpenMenu: () => void;
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onJump: () => void;
  onMoveUpStart?: () => void;
  onMoveUpEnd?: () => void;
  onMoveDownStart?: () => void;
  onMoveDownEnd?: () => void;
  onSetCruiseLowStop?: () => void;
  onSetCruiseHigh?: () => void;
}

export const MobileLandscape4Phones: React.FC<MobileLandscape4PhonesProps> = ({
  selectedOpossum,
  defaultRider,
  onExitGame,
  currentLevelId,
  currentLevel,
  playerZ,
  score,
  ticksEaten,
  Measured_Distance_Value,
  getEdibleItemName,
  canvasRef,
  isPlaying,
  onTogglePlayPause,
  onOpenMenu,
  onMoveLeft,
  onMoveRight,
  onJump,
  onMoveUpStart,
  onMoveUpEnd,
  onMoveDownStart,
  onMoveDownEnd,
  onSetCruiseLowStop,
  onSetCruiseHigh
}) => {
  const [showLateralDecks, setShowLateralDecks] = useState<boolean>(true);

  return (
    <div
      id="Mobile_Landscape_Root"
      className="fixed inset-0 w-full h-dvh bg-black flex flex-col justify-between overflow-hidden z-50"
    >
      {/* 1. Low-Profile Top HUD */}
      <LandscapeHUD
        currentLevelId={currentLevelId}
        currentLevel={currentLevel}
        playerZ={playerZ}
        score={score}
        ticksEaten={ticksEaten}
        Measured_Distance_Value={Measured_Distance_Value}
        getEdibleItemName={getEdibleItemName}
        selectedOpossum={selectedOpossum}
        defaultRider={defaultRider}
      />

      {/* 2. Main Center Body: Left Controls Deck + Center Canvas + Right Controls Deck */}
      <div
        id="Mobile_Landscape_Body"
        className="flex-1 w-full h-full flex items-center justify-between px-2 py-1 overflow-hidden relative"
      >
        {/* LEFT DECK: Directional D-Pad (Toggleable for edge-to-edge pure canvas play) */}
        {showLateralDecks && (
          <div className="w-[22%] min-w-[120px] max-w-[160px] h-full flex items-center justify-center flex-shrink-0 z-10">
            <LandscapeLeftDeck
              onMoveLeft={onMoveLeft}
              onMoveRight={onMoveRight}
              onMoveUpStart={onMoveUpStart}
              onMoveUpEnd={onMoveUpEnd}
              onMoveDownStart={onMoveDownStart}
              onMoveDownEnd={onMoveDownEnd}
            />
          </div>
        )}

        {/* CENTER VIEW: Amber-Bordered Widescreen Canvas Viewport */}
        <div className="flex-1 h-full flex items-center justify-center relative p-1 overflow-hidden">
          <LandscapeGameView
            canvasRef={canvasRef}
            isPlaying={isPlaying}
            onMoveLeft={onMoveLeft}
            onMoveRight={onMoveRight}
            onJump={onJump}
            onMoveUpStart={onMoveUpStart}
            onMoveUpEnd={onMoveUpEnd}
            onMoveDownStart={onMoveDownStart}
            onMoveDownEnd={onMoveDownEnd}
            className="w-full h-full max-w-[840px] max-h-[400px]"
          />

          {/* Quick Deck Toggle at Bottom Center of Canvas */}
          <button
            type="button"
            onClick={() => setShowLateralDecks((prev) => !prev)}
            className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] bg-black/85 border border-amber-700/80 text-[10px] font-mono text-amber-200 touch-manipulation whitespace-nowrap"
            aria-label={showLateralDecks ? "Hide on-screen side controls" : "Show on-screen side controls"}
            title="Toggle side controls"
          >
            {showLateralDecks ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
            <span>{showLateralDecks ? "Hide Decks" : "Show Decks"}</span>
          </button>
        </div>

        {/* RIGHT DECK: Pause, Menu Button placed directly below Pause, Jump, Cruise */}
        {showLateralDecks && (
          <div className="w-[22%] min-w-[120px] max-w-[160px] h-full flex items-center justify-center flex-shrink-0 z-10">
            <LandscapeRightDeck
              isPlaying={isPlaying}
              onTogglePlayPause={onTogglePlayPause}
              onOpenMenu={onOpenMenu}
              onJump={onJump}
              onSetCruiseLowStop={onSetCruiseLowStop}
              onSetCruiseHigh={onSetCruiseHigh}
            />
          </div>
        )}
      </div>
    </div>
  );
};
