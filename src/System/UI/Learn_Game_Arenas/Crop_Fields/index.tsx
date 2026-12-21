/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Sprout, Sparkles, Volume2 } from "lucide-react";
import { playArenaAcousticPreview, ARENA_ACOUSTIC_PROFILES } from "../General";

export const CropFieldsArenasView: React.FC = () => {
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
      id: "wheat_and_barley_fields",
      name: "Wheat & Barley Fields",
      description: "Golden rolling waves of grain swaying under a warm afternoon sun with gentle rustling soundscapes.",
      hazards: "Hidden field mice and sudden tractor ruts.",
      ticks: "Golden grain ticks.",
      theme: "Wheat Gold & Straw"
    },
    {
      id: "corn_field",
      name: "Corn & Maize Labyrinth",
      description: "Towering stalks of corn forming a dense maze where giant opossums can dash between rows.",
      hazards: "Monkeys ambushing from corn canopy.",
      ticks: "Corn husk ticks.",
      theme: "Forest Green & Corn Yellow"
    },
    {
      id: "rice_field",
      name: "Rice & Paddy Terraces",
      description: "Flooded stepped paddy terraces reflecting the sky with tranquil water ripples.",
      hazards: "Slick muddy banks requiring steady steering.",
      ticks: "Water droplet ticks.",
      theme: "Water Blue & Paddy Green"
    },
    {
      id: "amaranth_and_millet_fields",
      name: "Amaranth, Millet & Quinoa",
      description: "Vibrant red and purple grain plumes standing tall in rich agricultural acreage.",
      hazards: "Dense vegetation slowing down lane changes.",
      ticks: "Nutrient-rich grain ticks.",
      theme: "Burgundy Red & Gold"
    },
    {
      id: "vegetable_fields",
      name: "Vegetable Fields (Carrots & Tomatoes)",
      description: "Organized rows of crisp carrots, juicy red tomatoes, bell peppers, and leafy spinach.",
      hazards: "Feral pigs digging up root trenches.",
      ticks: "Vine-ripe organic ticks.",
      theme: "Tomato Red & Carrot Orange"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-green-950/20 border border-green-500/40 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-extrabold text-green-300 flex items-center gap-2 mb-2">
          <Sprout className="w-5 h-5 text-green-400" />
          <span>Crop & Vegetable Fields Arenas</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          Harvest ticks across vast agricultural plains, golden wheat rows, and towering corn mazes while dodging feral pigs and monkeys.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {arenas.map((arena) => {
          const profile = ARENA_ACOUSTIC_PROFILES[arena.id];
          const isPlaying = activeSoundId === arena.id;

          return (
            <div
              key={arena.id}
              className="bg-zinc-900/90 border border-green-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-green-400 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-green-200 uppercase">{arena.name}</h4>
                  <button
                    type="button"
                    onClick={() => handleTestSound(arena.id)}
                    className={`px-2.5 py-1.5 rounded transition cursor-pointer flex items-center gap-1.5 text-xs font-bold min-h-[34px] ${
                      isPlaying
                        ? "bg-green-500 text-zinc-950 shadow-[0_0_12px_rgba(34,197,94,0.5)] animate-pulse"
                        : "bg-green-950 hover:bg-green-900 text-green-300"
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
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-green-950/80 border border-green-500/30 text-[10px] font-mono text-green-300/90 max-w-full">
                    <Sparkles className="w-3 h-3 text-green-400 shrink-0" />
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
