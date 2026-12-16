/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Mountain, Volume2 } from "lucide-react";
import { playProceduralSound } from "../../../Sound/TTS";

export const CavesArenasView: React.FC = () => {
  const arenas = [
    {
      name: "Rainbow Tile Cave",
      description: "Subterranean cavern paved with 30cm x 30cm glowing chromatic quartz tiles reflecting prism light across stalactites.",
      hazards: "Echoing monkey screeches and slippery crystal floors.",
      ticks: "Prismatic crystal ticks embedded in quartz veins.",
      theme: "Rainbow Chromatic & Basalt"
    },
    {
      name: "Rasta Cave",
      description: "Underground sanctuary adorned with red, gold, and green mineral bands, glowing moss, and acoustic resonance chambers.",
      hazards: "Monkeys riding golden moose through narrow caverns.",
      ticks: "Reggae-rhythm bouncing ticks.",
      theme: "Red, Gold, Green & Charcoal"
    },
    {
      name: "Diamond Mine",
      description: "Glittering tunnels sparkling with raw diamond clusters and suspended minecart rails.",
      hazards: "Loose boulder falls and sudden cart tracks.",
      ticks: "Diamond-hard crystalline ticks.",
      theme: "Ice Blue, Silver & Black"
    },
    {
      name: "Emerald Mine",
      description: "Deep subterranean chambers glowing with rich green beryl veins and subterranean underground springs.",
      hazards: "Mist pools and slippery rock ledges.",
      ticks: "Emerald-green glowing ticks.",
      theme: "Deep Emerald & Slate"
    },
    {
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
        {arenas.map((arena, index) => (
          <div
            key={index}
            className="bg-zinc-900/90 border border-amber-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-amber-400 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-amber-200 uppercase">{arena.name}</h4>
                <button
                  onClick={() => playProceduralSound("tick")}
                  className="p-2 rounded bg-amber-950 hover:bg-amber-900 text-amber-300 transition cursor-pointer"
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
