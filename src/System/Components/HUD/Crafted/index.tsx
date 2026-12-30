/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";
import { HUDComponentProps } from "../General";
import { HUD as StandardHUD } from "../../../UI/Play_Area/Main/HUD";
import { HUDCraftedGeneral } from "./General";

export const CraftedHUD: React.FC<HUDComponentProps> = (props) => {
  const { themeStyle = "default" } = props;

  if (themeStyle === "transparent") {
    return (
      <div id="Transparent_HUD_Overlay" className="w-full flex flex-wrap justify-between items-center gap-x-4 gap-y-1 px-3 sm:px-4 py-2 bg-black/75 border-y border-white/20 text-white font-mono tabular-nums text-xs sm:text-sm z-30">
        <div>
          <span className="text-yellow-300 font-bold">Level {props.currentLevelId}</span> · {props.Measured_Distance_Value(props.playerZ)} / {props.Measured_Distance_Value(props.currentLevel.targetDistance)}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <span>Score <span className="font-bold text-green-300">{props.score}</span></span>
          <span>{props.getEdibleItemName(props.currentLevelId)} <span className="font-bold text-yellow-200">{props.ticksEaten}</span></span>
        </div>
      </div>
    );
  }

  if (themeStyle === "storybook") {
    return (
      <div id="Storybook_HUD_Bar" className="w-full bg-[#fdf6e3] text-[#433422] border-y border-[#d3c6aa] px-4 sm:px-6 py-2.5 font-serif flex flex-wrap justify-between items-center gap-x-4 gap-y-1 text-sm">
        <div>
          <span className="font-bold italic">Chapter {props.currentLevelId}:</span> {props.currentLevel.name}
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 font-semibold tabular-nums">
          <span>Progress: {props.Measured_Distance_Value(props.playerZ)} / {props.Measured_Distance_Value(props.currentLevel.targetDistance)}</span>
          <span>Points: {props.score}</span>
          <span>{props.getEdibleItemName(props.currentLevelId)}: {props.ticksEaten}</span>
        </div>
      </div>
    );
  }

  if (themeStyle === "quilted") {
    return (
      <div id="Quilted_HUD_Bar" className="w-full bg-indigo-950 border-y border-indigo-700/70 px-3 sm:px-4 py-2 text-indigo-100 font-mono tabular-nums text-xs sm:text-sm flex flex-wrap justify-between items-center gap-x-4 gap-y-1">
        <div>
          <span className="text-yellow-300 font-bold">Stage {props.currentLevelId}</span> · {props.currentLevel.name}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <span>Distance <span className="text-white font-bold">{props.Measured_Distance_Value(props.playerZ)} / {props.Measured_Distance_Value(props.currentLevel.targetDistance)}</span></span>
          <span>Score <span className="text-yellow-300 font-bold">{props.score}</span></span>
          <span>{props.getEdibleItemName(props.currentLevelId)} <span className="text-emerald-300 font-bold">{props.ticksEaten}</span></span>
        </div>
      </div>
    );
  }

  return <StandardHUD {...props} />;
};

export { HUDCraftedGeneral };
