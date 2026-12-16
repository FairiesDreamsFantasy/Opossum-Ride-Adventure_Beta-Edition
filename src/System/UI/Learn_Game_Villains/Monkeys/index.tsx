/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Skull, Volume2 } from "lucide-react";
import { playProceduralSound } from "../../../Sound/TTS";

export const MonkeysVillainsView: React.FC = () => {
  const villains = [
    {
      name: "Screeching Canopy Monkey",
      appearance: "Agile, amber-furred primates wearing mischievous grins and tossing slippery banana peels onto the path.",
      behavior: "Patrols overhead branches and swoops down to disrupt giant opossum riders.",
      countermeasure: "Execute a parabolic gravity jump (Spacebar) to clear thrown projectiles.",
      threat: "Medium"
    },
    {
      name: "Moose-Riding Commander Monkey",
      appearance: "A swaggering chief monkey wearing a golden crown, perched atop a massive 7-foot moose charging down lanes.",
      behavior: "Directs coordinated lane-blocking charges and screeches loud tactical warnings.",
      countermeasure: "Rapidly strafe to adjacent lanes and trigger opossum vocal chatter to stun.",
      threat: "Very High"
    },
    {
      name: "Banana-Bomb Specialist",
      appearance: "Stocky grey monkey carrying unpeeled explosive yellow banana clusters with sizzling fuses.",
      behavior: "Lobs high-trajectory explosive fruit that creates temporary path craters.",
      countermeasure: "Maintain full forward speed (ArrowUp / W) to outrun the blast zone.",
      threat: "High"
    },
    {
      name: "Pickpocket Imp",
      appearance: "Small, lightning-fast agile monkey that attempts to swipe collected ticks right off the opossum's fur.",
      behavior: "Sneaks in low from the side ferns when distracted by larger opponents.",
      countermeasure: "Press S or L to issue an intimidating opossum hiss that scares them away.",
      threat: "Moderate"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-red-950/20 border border-red-500/40 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-extrabold text-red-300 flex items-center gap-2 mb-2">
          <Skull className="w-5 h-5 text-red-400" />
          <span>Malicious Monkeys Gallery</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          The malicious monkeys are the most common instigators in the game, known for throwing banana peels, screeching warnings, and riding massive moose into battle.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {villains.map((villain, index) => (
          <div
            key={index}
            className="bg-zinc-900/90 border border-red-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-red-400 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-red-200 uppercase">{villain.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800">
                    Threat: {villain.threat}
                  </span>
                  <button
                    onClick={() => playProceduralSound("chatter")}
                    className="p-2 rounded bg-red-950 hover:bg-red-900 text-red-300 transition cursor-pointer"
                    title="Test Vocal Cue"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed"><strong>Appearance:</strong> {villain.appearance}</p>
              <p className="text-xs text-zinc-300 leading-relaxed"><strong>Behavior:</strong> {villain.behavior}</p>
              <div className="text-[11px] space-y-1 pt-2 border-t border-zinc-800 font-mono text-amber-300">
                <p><strong>Countermeasure:</strong> {villain.countermeasure}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
