/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Zap, Sparkles, Volume2 } from "lucide-react";
import { playVillainAcousticPreview, VILLAIN_ACOUSTIC_PROFILES } from "../General";

export const PoachersVillainsView: React.FC = () => {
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
      id: "shadow_net_poacher",
      name: "Shadow Net Poacher",
      appearance: "Stealthy human poachers dressed in dark camouflage, deploying drop-nets along jungle and forest borders.",
      behavior: "Attempts to capture giant opossums and interfere with tick harvesting runs.",
      countermeasure: "Dodge to outer lanes or trigger opossum vocal chatter to disorient.",
      threat: "High"
    },
    {
      id: "trapwire_engineer",
      name: "Trapwire Engineer",
      appearance: "Cunning saboteur placing invisible tripwires across pathways.",
      behavior: "Lays low-profile traps that temporarily halt opossum momentum upon contact.",
      countermeasure: "Scan the horizon ahead using the 'o' key to spot wire glints before arrival.",
      threat: "Moderate"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-purple-950/20 border border-purple-500/40 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-extrabold text-purple-300 flex items-center gap-2 mb-2">
          <Zap className="w-5 h-5 text-purple-400" />
          <span>Rival Poachers Gallery</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          Human poachers and trap engineers patrol wilderness borders attempting to obstruct giant opossum rides. Keep sharp reflexes and scan ahead.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {villains.map((villain) => {
          const profile = VILLAIN_ACOUSTIC_PROFILES[villain.id];
          const isPlaying = activeSoundId === villain.id;

          return (
            <div
              key={villain.id}
              className="bg-zinc-900/90 border border-purple-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-purple-400 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-purple-200 uppercase">{villain.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                      {villain.threat}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleTestSound(villain.id)}
                      className={`px-2.5 py-1.5 rounded transition cursor-pointer flex items-center gap-1.5 text-xs font-bold min-h-[34px] ${
                        isPlaying
                          ? "bg-purple-500 text-zinc-950 shadow-[0_0_12px_rgba(168,85,247,0.5)] animate-pulse"
                          : "bg-purple-950 hover:bg-purple-900 text-purple-300"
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
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-purple-950/80 border border-purple-500/30 text-[10px] font-mono text-purple-300/90 max-w-full">
                    <Sparkles className="w-3 h-3 text-purple-400 shrink-0" />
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
