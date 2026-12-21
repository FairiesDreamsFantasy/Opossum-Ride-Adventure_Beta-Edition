/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Volume2 } from "lucide-react";
import { playArenaAcousticPreview, ARENA_ACOUSTIC_PROFILES } from "../General";

export const TemplesArenasView: React.FC = () => {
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

  const handleTestSound = (arenaId: string) => {
    if (stopPreviewRef.current) {
      stopPreviewRef.current();
      stopPreviewRef.current = null;
    }
    if (activeSoundId === arenaId) {
      setActiveSoundId(null);
      return;
    }
    const stop = playArenaAcousticPreview(arenaId, (isPlaying) => {
      setActiveSoundId(isPlaying ? arenaId : null);
    });
    stopPreviewRef.current = stop;
  };

  const arenas = [
    {
      id: "golden_chamber",
      name: "Golden Chamber",
      description: "A majestic hall lined with pure gold leaf pillars, velvet drapes, and acoustic reverberation chambers.",
      hazards: "Monkeys guarding sacred golden relics.",
      ticks: "Gilded metallic ticks.",
      theme: "Pure Gold & Crimson Velvet"
    },
    {
      id: "grand_fairy_temple",
      name: "Grand Fairy Temple",
      description: "An ethereal sanctuary with glowing rune inscriptions, levitating altar stones, and fairy light beams.",
      hazards: "Magical gravitational flux fields.",
      ticks: "Stardust enchanted ticks.",
      theme: "Soft Pink, Gold & White"
    },
    {
      id: "jade_gallery",
      name: "Jade Gallery",
      description: "Cool imperial corridors carved from translucent green jade panels with reflecting lotus pools.",
      hazards: "Slick jade bridge crossings.",
      ticks: "Jade-carved lotus ticks.",
      theme: "Imperial Jade & Silver"
    },
    {
      id: "rainbow_passage",
      name: "Rainbow Passage",
      description: "A kaleidoscopic corridor where light refracts through prism stained-glass windows.",
      hazards: "Strobe lighting effects testing visual reflexes.",
      ticks: "Prism refractive ticks.",
      theme: "Full Spectrum Rainbow"
    },
    {
      id: "silent_shrine",
      name: "Silent Shrine",
      description: "A tranquil meditative pagoda surrounded by ringing brass singing bowls and ancient parchment scrolls.",
      hazards: "Acoustic resonance wave barriers.",
      ticks: "Singing bowl harmonic ticks.",
      theme: "Bronze, Parchment & Charcoal"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-yellow-950/20 border border-yellow-500/40 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-extrabold text-yellow-300 flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-yellow-400" />
          <span>Temples & Shrines Arenas</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          Explore sacred chambers of gold, jade, and fairy light where mathematical acoustics and legendary guardians await.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {arenas.map((arena) => {
          const profile = ARENA_ACOUSTIC_PROFILES[arena.id];
          const isPlaying = activeSoundId === arena.id;

          return (
            <div
              key={arena.id}
              className="bg-zinc-900/90 border border-yellow-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-yellow-400 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-yellow-200 uppercase">{arena.name}</h4>
                  <button
                    type="button"
                    onClick={() => handleTestSound(arena.id)}
                    className={`px-2.5 py-1.5 rounded transition cursor-pointer flex items-center gap-1.5 text-xs font-bold min-h-[34px] ${
                      isPlaying
                        ? "bg-yellow-500 text-zinc-950 shadow-[0_0_12px_rgba(234,179,8,0.5)] animate-pulse"
                        : "bg-yellow-950 hover:bg-yellow-900 text-yellow-300"
                    }`}
                    title={
                      isPlaying
                        ? "Playing authentic acoustic preview..."
                        : `Play acoustic footstep & ambient preview for ${arena.name}`
                    }
                    aria-label={`Test authentic acoustic sound for ${arena.name}`}
                  >
                    <Volume2 className={`w-4 h-4 ${isPlaying ? "animate-bounce" : ""}`} />
                    <span className="text-[11px] font-semibold">{isPlaying ? "Playing..." : "Test Sound"}</span>
                  </button>
                </div>

                {profile && (
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-yellow-950/80 border border-yellow-500/30 text-[10px] font-mono text-yellow-300/90 max-w-full">
                    <Sparkles className="w-3 h-3 text-yellow-400 shrink-0" />
                    <span className="truncate">{profile.acousticSummary}</span>
                  </div>
                )}

                <p className="text-xs text-zinc-300 leading-relaxed">{arena.description}</p>
                <div className="text-[11px] space-y-1 pt-2 border-t border-zinc-800 font-mono">
                  <p className="text-amber-300"><strong>Hazards:</strong> {arena.hazards}</p>
                  <p className="text-green-300"><strong>Ticks:</strong> {arena.ticks}</p>
                  <p className="text-purple-300"><strong>Theme:</strong> {arena.theme}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
