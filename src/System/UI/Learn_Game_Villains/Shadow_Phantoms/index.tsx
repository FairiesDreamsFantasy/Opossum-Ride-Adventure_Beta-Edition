/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Ghost, Sparkles, Volume2 } from "lucide-react";
import { playVillainAcousticPreview, VILLAIN_ACOUSTIC_PROFILES } from "../General";

export const ShadowPhantomsVillainsView: React.FC = () => {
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
      id: "subterranean_phantom",
      name: "Subterranean Phantom",
      appearance: "Translucent, glowing spectral opossums with neon cyan eyes haunting the deepest quartz caves.",
      behavior: "Flickers in and out of existence, creating acoustic illusions and disorienting echoes.",
      countermeasure: "Rely on screen reader auditory announcements ('R' key) rather than visual tracking.",
      threat: "Extreme"
    },
    {
      id: "abyssal_echo_wraith",
      name: "Abyssal Echo Wraith",
      appearance: "Shrouded shadowy figures floating above cavern floors, absorbing ambient light.",
      behavior: "Creates cold drafts that temporarily reduce opossum acceleration speed.",
      countermeasure: "Activate high-warmth booster items and accelerate with ArrowUp / W.",
      threat: "High"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-cyan-950/20 border border-cyan-500/40 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-extrabold text-cyan-300 flex items-center gap-2 mb-2">
          <Ghost className="w-5 h-5 text-cyan-400" />
          <span>Shadow Phantoms Gallery</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          Encountered only in the deepest subterranean caverns and temples, these spectral phantoms test auditory awareness and mental resolve.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {villains.map((villain) => {
          const profile = VILLAIN_ACOUSTIC_PROFILES[villain.id];
          const isPlaying = activeSoundId === villain.id;

          return (
            <div
              key={villain.id}
              className="bg-zinc-900/90 border border-cyan-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-cyan-400 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-cyan-200 uppercase">{villain.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                      {villain.threat}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleTestSound(villain.id)}
                      className={`px-2.5 py-1.5 rounded transition cursor-pointer flex items-center gap-1.5 text-xs font-bold min-h-[34px] ${
                        isPlaying
                          ? "bg-cyan-500 text-zinc-950 shadow-[0_0_12px_rgba(6,182,212,0.5)] animate-pulse"
                          : "bg-cyan-950 hover:bg-cyan-900 text-cyan-300"
                      }`}
                      title={
                        isPlaying
                          ? "Playing authentic spectral preview..."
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
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 text-[10px] font-mono text-cyan-300/90 max-w-full">
                    <Sparkles className="w-3 h-3 text-cyan-400 shrink-0" />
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
