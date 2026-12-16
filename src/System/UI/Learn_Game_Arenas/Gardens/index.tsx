/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Flower2, Sparkles, Shield, Volume2 } from "lucide-react";
import { playProceduralSound } from "../../../Sound/TTS";

export const GardensArenasView: React.FC = () => {
  const arenas = [
    {
      name: "Botanical Maze",
      description: "A labyrinthine garden of trimmed boxwood hedges and glowing night-blooming flowers where giant opossums navigate winding hedgerows.",
      hazards: "Monkeys hiding behind ivy arches and erratic moose patrol.",
      ticks: "High density of sweet nectar ticks along hedgerow corners.",
      theme: "Verdant Green & Gold trim"
    },
    {
      name: "Butterfly Sanctuary",
      description: "A serene glass dome filled with floating iridescent morpho butterflies and cascading wisteria vines.",
      hazards: "Gentle wind currents altering jump trajectories.",
      ticks: "Bioluminescent pollen ticks hiding on petals.",
      theme: "Lavender, Emerald & Gold"
    },
    {
      name: "Zen Stone Garden",
      description: "Raked white gravel waves surrounding weathered mossy basalt boulders under a starlit bamboo canopy.",
      hazards: "Slippery gravel pathways requiring precise strafing.",
      ticks: "Quiet stone-carved tick deposits.",
      theme: "Monochrome Granite & Moss"
    },
    {
      name: "Orchid Glasshouse",
      description: "Humid tropical glass conservatory featuring rare purple and yellow orchids with steam vents.",
      hazards: "Occasional steam bursts that obscure lane visibility.",
      ticks: "Dew-drop ticks on orchid leaves.",
      theme: "Magenta & Deep Forest Green"
    },
    {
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
        {arenas.map((arena, index) => (
          <div
            key={index}
            className="bg-zinc-900/90 border border-emerald-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-emerald-400 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-emerald-200 uppercase">{arena.name}</h4>
                <button
                  onClick={() => playProceduralSound("chatter")}
                  className="p-2 rounded bg-emerald-950 hover:bg-emerald-900 text-emerald-300 transition cursor-pointer"
                  title="Test Arena Sound"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">{arena.description}</p>
              <div className="text-[11px] space-y-1 pt-2 border-t border-zinc-800 font-mono">
                <p className="text-amber-300"><strong>Hazards:</strong> {arena.hazards}</p>
                <p className="text-green-300"><strong>Ticks:</strong> {arena.ticks}</p>
                <p className="text-purple-300"><strong>Theme:</strong> {arena.theme}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
