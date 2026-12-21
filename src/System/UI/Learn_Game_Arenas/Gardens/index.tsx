/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Flower2, Sparkles, Volume2 } from "lucide-react";
import { playArenaAcousticPreview, ARENA_ACOUSTIC_PROFILES } from "../General";

export const GardensArenasView: React.FC = () => {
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
      id: "botanical_maze",
      name: "Botanical Maze",
      description: "A labyrinthine garden of trimmed boxwood hedges and glowing night-blooming flowers where giant opossums navigate winding hedgerows.",
      hazards: "Monkeys hiding behind ivy arches and erratic moose patrol.",
      ticks: "High density of sweet nectar ticks along hedgerow corners.",
      theme: "Verdant Green & Gold trim"
    },
    {
      id: "butterfly_sanctuary",
      name: "Butterfly Sanctuary",
      description: "A serene glass dome filled with floating iridescent morpho butterflies and cascading wisteria vines.",
      hazards: "Gentle wind currents altering jump trajectories.",
      ticks: "Bioluminescent pollen ticks hiding on petals.",
      theme: "Lavender, Emerald & Gold"
    },
    {
      id: "zen_stone_garden",
      name: "Zen Stone Garden",
      description: "Raked white gravel waves surrounding weathered mossy basalt boulders under a starlit bamboo canopy.",
      hazards: "Slippery gravel pathways requiring precise strafing.",
      ticks: "Quiet stone-carved tick deposits.",
      theme: "Monochrome Granite & Moss"
    },
    {
      id: "orchid_glasshouse",
      name: "Orchid Glasshouse",
      description: "Humid tropical glass conservatory featuring rare purple and yellow orchids with steam vents.",
      hazards: "Occasional steam bursts that obscure lane visibility.",
      ticks: "Dew-drop ticks on orchid leaves.",
      theme: "Magenta & Deep Forest Green"
    },
    {
      id: "edible_berry_garden",
      name: "Edible Berry Garden",
      description: "Abundant rows of plump blackberries, raspberries, and strawberries ripe for harvesting.",
      hazards: "Sticky bramble patches that slow down opossum stride.",
      ticks: "Juicy wild berry ticks.",
      theme: "Ruby Red & Leafy Green"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-emerald-950/20 border border-emerald-500/40 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-extrabold text-emerald-300 flex items-center gap-2 mb-2">
          <Flower2 className="w-5 h-5 text-emerald-400" />
          <span>Gardens & Mazes Arenas</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          The garden arenas test precision movement, lane switching, and vertical parabolic jumps over trimmed hedges and botanical marvels.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {arenas.map((arena) => {
          const profile = ARENA_ACOUSTIC_PROFILES[arena.id];
          const isPlaying = activeSoundId === arena.id;

          return (
            <div
              key={arena.id}
              className="bg-zinc-900/90 border border-emerald-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-emerald-400 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-emerald-200 uppercase">{arena.name}</h4>
                  <button
                    type="button"
                    onClick={() => handleTestSound(arena.id)}
                    className={`px-2.5 py-1.5 rounded transition cursor-pointer flex items-center gap-1.5 text-xs font-bold min-h-[34px] ${
                      isPlaying
                        ? "bg-emerald-500 text-zinc-950 shadow-[0_0_12px_rgba(16,185,129,0.5)] animate-pulse"
                        : "bg-emerald-950 hover:bg-emerald-900 text-emerald-300"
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
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/30 text-[10px] font-mono text-emerald-300/90 max-w-full">
                    <Sparkles className="w-3 h-3 text-emerald-400 shrink-0" />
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
