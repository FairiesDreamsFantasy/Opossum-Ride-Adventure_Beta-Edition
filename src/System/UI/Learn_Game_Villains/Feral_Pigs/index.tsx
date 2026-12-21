/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { ShieldAlert, Sparkles, Volume2 } from "lucide-react";
import { playVillainAcousticPreview, VILLAIN_ACOUSTIC_PROFILES } from "../General";

export const FeralPigsVillainsView: React.FC = () => {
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
      id: "rooting_razorback",
      name: "Rooting Razorback",
      appearance: "Large, muscular wild boars with bristling dark coats, sharp tusks, and muddy snouts.",
      behavior: "Roots up agricultural soil in crop fields, digging deep trenches that destabilize opossum steering.",
      countermeasure: "Jump over root trenches using the Spacebar and maintain steady lane trajectory.",
      threat: "Medium"
    },
    {
      id: "mud_wallowing_sounder",
      name: "Mud-Wallowing Sounder",
      appearance: "A pack of aggressive wild pigs charging in tight formation across vegetable acreage.",
      behavior: "Blocks entire pathways in coordinated packs, forcing sudden reversals or high jumps.",
      countermeasure: "Use the reverse key (ArrowDown / S) to pause and wait for the sounder to pass.",
      threat: "High"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-orange-950/20 border border-orange-500/40 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-extrabold text-orange-300 flex items-center gap-2 mb-2">
          <ShieldAlert className="w-5 h-5 text-orange-400" />
          <span>Feral Pigs Gallery</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          Feral pigs inhabit agricultural crop fields and orchards, tearing up soil and creating obstacles that require sharp steering reflexes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {villains.map((villain) => {
          const profile = VILLAIN_ACOUSTIC_PROFILES[villain.id];
          const isPlaying = activeSoundId === villain.id;

          return (
            <div
              key={villain.id}
              className="bg-zinc-900/90 border border-orange-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-orange-400 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-orange-200 uppercase">{villain.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orange-950 text-orange-300 border border-orange-800">
                      {villain.threat}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleTestSound(villain.id)}
                      className={`px-2.5 py-1.5 rounded transition cursor-pointer flex items-center gap-1.5 text-xs font-bold min-h-[34px] ${
                        isPlaying
                          ? "bg-orange-500 text-zinc-950 shadow-[0_0_12px_rgba(249,115,22,0.5)] animate-pulse"
                          : "bg-orange-950 hover:bg-orange-900 text-orange-300"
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
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-orange-950/80 border border-orange-500/30 text-[10px] font-mono text-orange-300/90 max-w-full">
                    <Sparkles className="w-3 h-3 text-orange-400 shrink-0" />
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
