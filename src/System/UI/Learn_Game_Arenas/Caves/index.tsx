/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Mountain, Sparkles, Volume2 } from "lucide-react";
import { playArenaAcousticPreview, ARENA_ACOUSTIC_PROFILES } from "../General";

export const CavesArenasView: React.FC = () => {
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
      id: "rainbow_tile_cave",
      name: "Rainbow Tile Cave",
      description: "Subterranean cavern paved with 30cm x 30cm glowing chromatic quartz tiles reflecting prism light across stalactites.",
      hazards: "Echoing monkey screeches and slippery crystal floors.",
      ticks: "Prismatic crystal ticks embedded in quartz veins.",
      theme: "Rainbow Chromatic & Basalt"
    },
    {
      id: "rasta_cave",
      name: "Rasta Cave",
      description: "Underground sanctuary adorned with red, gold, and green mineral bands, glowing moss, and acoustic resonance chambers.",
      hazards: "Monkeys riding golden moose through narrow caverns.",
      ticks: "Reggae-rhythm bouncing ticks.",
      theme: "Red, Gold, Green & Charcoal"
    },
    {
      id: "diamond_mine",
      name: "Diamond Mine",
      description: "Glittering tunnels sparkling with raw diamond clusters and suspended minecart rails.",
      hazards: "Loose boulder falls and sudden cart tracks.",
      ticks: "Diamond-hard crystalline ticks.",
      theme: "Ice Blue, Silver & Black"
    },
    {
      id: "emerald_mine",
      name: "Emerald Mine",
      description: "Deep subterranean chambers glowing with rich green beryl veins and subterranean underground springs.",
      hazards: "Mist pools and slippery rock ledges.",
      ticks: "Emerald-green glowing ticks.",
      theme: "Deep Emerald & Slate"
    },
    {
      id: "gold_and_salt_mines",
      name: "Gold & Salt Mines",
      description: "Ancient tunnels carved out of massive salt crystal monoliths with veins of gleaming gold ore.",
      hazards: "High sodium slickness and narrow wooden trestles.",
      ticks: "Salt-encrusted golden ticks.",
      theme: "Amber Gold & Salt White"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-amber-950/20 border border-amber-500/40 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-extrabold text-amber-300 flex items-center gap-2 mb-2">
          <Mountain className="w-5 h-5 text-amber-400" />
          <span>Caves & Mines Arenas</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          Traverse subterranean labyrinths lit by glowing quartz, echoing with crystal acoustics and guarded by moose-riding monkeys.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {arenas.map((arena) => {
          const profile = ARENA_ACOUSTIC_PROFILES[arena.id];
          const isPlaying = activeSoundId === arena.id;

          return (
            <div
              key={arena.id}
              className="bg-zinc-900/90 border border-amber-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-amber-400 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-amber-200 uppercase">{arena.name}</h4>
                  <button
                    type="button"
                    onClick={() => handleTestSound(arena.id)}
                    className={`px-2.5 py-1.5 rounded transition cursor-pointer flex items-center gap-1.5 text-xs font-bold min-h-[34px] ${
                      isPlaying
                        ? "bg-amber-500 text-zinc-950 shadow-[0_0_12px_rgba(245,158,11,0.5)] animate-pulse"
                        : "bg-amber-950 hover:bg-amber-900 text-amber-300"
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
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/30 text-[10px] font-mono text-amber-300/90 max-w-full">
                    <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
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
