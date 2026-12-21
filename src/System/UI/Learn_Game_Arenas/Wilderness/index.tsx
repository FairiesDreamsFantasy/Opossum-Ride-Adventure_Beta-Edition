/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Compass, Sparkles, Volume2 } from "lucide-react";
import { playArenaAcousticPreview, ARENA_ACOUSTIC_PROFILES } from "../General";

export const WildernessArenasView: React.FC = () => {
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
      id: "boreal_spruce_taiga",
      name: "Boreal Spruce Taiga",
      description: "Dense evergreen pine forests under crisp northern skies with frost-covered needle beds.",
      hazards: "Low-hanging pine branches and moose ruts.",
      ticks: "Frosty pine needle ticks.",
      theme: "Dark Pine & Snow"
    },
    {
      id: "quartz_singing_dunes",
      name: "Quartz Singing Dunes",
      description: "Vast desert ergs of quartz sand that resonate with acoustic hums when wind sweeps across ridges.",
      hazards: "Shifting sands and heat haze distortions.",
      ticks: "Sun-baked sand ticks.",
      theme: "Amber Sand & Azure Sky"
    },
    {
      id: "alpine_snow_saddle",
      name: "Alpine Snow Saddle",
      description: "High mountain passes swept by chilly gales with panoramic views of jagged granite peaks.",
      hazards: "Ice patches causing sliding steering drift.",
      ticks: "Glacial ice ticks.",
      theme: "Ice Blue & Granite Gray"
    },
    {
      id: "tallgrass_prairie",
      name: "Tallgrass Prairie",
      description: "Endless rolling grasslands swaying in rhythmic synchronization with seasonal winds.",
      hazards: "Hidden badger holes and tallgrass stealth monkeys.",
      ticks: "Prairie grass ticks.",
      theme: "Golden Grass & Deep Soil"
    },
    {
      id: "basalt_volcanic_crest",
      name: "Basalt Volcanic Crest",
      description: "Rugged dark volcanic columns and cooling lava tubes glowing with geothermal warmth.",
      hazards: "Steam vents and jagged basalt rock shards.",
      ticks: "Thermal volcanic ticks.",
      theme: "Obsidian Black & Magma Red"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-sky-950/20 border border-sky-500/40 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-extrabold text-sky-300 flex items-center gap-2 mb-2">
          <Compass className="w-5 h-5 text-sky-400" />
          <span>Wilderness & Plains Arenas</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          Journey across untamed wilderness, singing desert dunes, alpine snow saddles, and volcanic mountain crests.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {arenas.map((arena) => {
          const profile = ARENA_ACOUSTIC_PROFILES[arena.id];
          const isPlaying = activeSoundId === arena.id;

          return (
            <div
              key={arena.id}
              className="bg-zinc-900/90 border border-sky-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-sky-400 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-sky-200 uppercase">{arena.name}</h4>
                  <button
                    type="button"
                    onClick={() => handleTestSound(arena.id)}
                    className={`px-2.5 py-1.5 rounded transition cursor-pointer flex items-center gap-1.5 text-xs font-bold min-h-[34px] ${
                      isPlaying
                        ? "bg-sky-500 text-zinc-950 shadow-[0_0_12px_rgba(14,165,233,0.5)] animate-pulse"
                        : "bg-sky-950 hover:bg-sky-900 text-sky-300"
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
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-sky-950/80 border border-sky-500/30 text-[10px] font-mono text-sky-300/90 max-w-full">
                    <Sparkles className="w-3 h-3 text-sky-400 shrink-0" />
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
