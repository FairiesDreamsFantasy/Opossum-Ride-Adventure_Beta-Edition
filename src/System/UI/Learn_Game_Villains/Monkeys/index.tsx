/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Skull, Sparkles, Volume2 } from "lucide-react";
import { playVillainAcousticPreview, VILLAIN_ACOUSTIC_PROFILES } from "../General";

export const MonkeysVillainsView: React.FC = () => {
  const [activeSoundId, setActiveSoundId] = useState<string | null>(null);
  const stopPreviewRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      if (stopPreviewRef.current) {
        stopPreviewRef.current();
        stopPreviewRef.current = null;
      }
    };
  }, []);

  const handleTestSound = (villainId: string) => {
    if (stopPreviewRef.current) {
      stopPreviewRef.current();
      stopPreviewRef.current = null;
    }
    if (activeSoundId === villainId) {
      setActiveSoundId(null);
      return;
    }
    const stop = playVillainAcousticPreview(villainId, (isPlaying) => {
      setActiveSoundId(isPlaying ? villainId : null);
    });
    stopPreviewRef.current = stop;
  };

  const villains = [
    {
      id: "screeching_canopy_monkey",
      name: "Screeching Canopy Monkey",
      appearance: "Agile, amber-furred primates wearing mischievous grins and tossing slippery banana peels onto the path.",
      behavior: "Patrols overhead branches and swoops down to disrupt giant opossum riders.",
      countermeasure: "Execute a parabolic gravity jump (Spacebar) to clear thrown projectiles.",
      threat: "Medium"
    },
    {
      id: "moose_riding_commander_monkey",
      name: "Moose-Riding Commander Monkey",
      appearance: "A swaggering chief monkey wearing a golden crown, perched atop a massive 7-foot moose charging down lanes.",
      behavior: "Directs coordinated lane-blocking charges and screeches loud tactical warnings.",
      countermeasure: "Rapidly strafe to adjacent lanes and trigger opossum vocal chatter to stun.",
      threat: "Very High"
    },
    {
      id: "banana_bomb_specialist",
      name: "Banana-Bomb Specialist",
      appearance: "Stocky grey monkey carrying unpeeled explosive yellow banana clusters with sizzling fuses.",
      behavior: "Lobs high-trajectory explosive fruit that creates temporary path craters.",
      countermeasure: "Maintain full forward speed (ArrowUp / W) to outrun the blast zone.",
      threat: "High"
    },
    {
      id: "pickpocket_imp",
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
        {villains.map((villain) => {
          const profile = VILLAIN_ACOUSTIC_PROFILES[villain.id];
          const isPlaying = activeSoundId === villain.id;

          return (
            <div
              key={villain.id}
              className="bg-zinc-900/90 border border-red-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-red-400 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-red-200 uppercase">{villain.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800">
                      Threat: {villain.threat}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleTestSound(villain.id)}
                      className={`px-2.5 py-1.5 rounded transition cursor-pointer flex items-center gap-1.5 text-xs font-bold min-h-[34px] ${
                        isPlaying
                          ? "bg-red-500 text-zinc-950 shadow-[0_0_12px_rgba(239,68,68,0.5)] animate-pulse"
                          : "bg-red-950 hover:bg-red-900 text-red-300"
                      }`}
                      title={
                        isPlaying
                          ? "Playing authentic bio-acoustic preview..."
                          : profile?.buttonLabel || `Play sound: ${villain.name}`
                      }
                      aria-label={`Test authentic sound for ${villain.name}`}
                    >
                      <Volume2 className={`w-4 h-4 ${isPlaying ? "animate-bounce" : ""}`} />
                      <span className="text-[11px] font-semibold">{isPlaying ? "Playing..." : "Test Sound"}</span>
                    </button>
                  </div>
                </div>

                {profile && (
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-red-950/80 border border-red-500/30 text-[10px] font-mono text-red-300/90 max-w-full">
                    <Sparkles className="w-3 h-3 text-red-400 shrink-0" />
                    <span className="truncate">{profile.acousticSummary}</span>
                  </div>
                )}

                <p className="text-xs text-zinc-300 leading-relaxed"><strong>Appearance:</strong> {villain.appearance}</p>
                <p className="text-xs text-zinc-300 leading-relaxed"><strong>Behavior:</strong> {villain.behavior}</p>
                <div className="text-[11px] space-y-1 pt-2 border-t border-zinc-800 font-mono text-amber-300">
                  <p><strong>Countermeasure:</strong> {villain.countermeasure}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
