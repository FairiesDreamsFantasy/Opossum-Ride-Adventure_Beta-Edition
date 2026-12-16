/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from "./index";
import React from "react";
import { Sprout, Volume2 } from "lucide-react";
import { playProceduralSound } from "../../../Sound/TTS";

export const CropFieldsArenasView: React.FC = () => {
  const arenas = [
    {
      name: "Wheat & Barley Fields",
      description: "Golden rolling waves of grain swaying under a warm afternoon sun with gentle rustling soundscapes.",
      hazards: "Hidden field mice and sudden tractor ruts.",
      ticks: "Golden grain ticks.",
      theme: "Wheat Gold & Straw"
    },
    {
      name: "Corn & Maize Labyrinth",
      description: "Towering stalks of corn forming a dense maze where giant opossums can dash between rows.",
      hazards: "Monkeys ambushing from corn canopy.",
      ticks: "Corn husk ticks.",
      theme: "Forest Green & Corn Yellow"
    },
    {
      name: "Rice & Paddy Terraces",
      description: "Flooded stepped paddy terraces reflecting the sky with tranquil water ripples.",
      hazards: "Slick muddy banks requiring steady steering.",
      ticks: "Water droplet ticks.",
      theme: "Water Blue & Paddy Green"
    },
    {
      name: "Amaranth, Millet & Quinoa",
      description: "Vibrant red and purple grain plumes standing tall in rich agricultural acreage.",
      hazards: "Dense vegetation slowing down lane changes.",
      ticks: "Nutrient-rich grain ticks.",
      theme: "Burgundy Red & Gold"
    },
    {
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
        {arenas.map((arena, index) => (
          <div
            key={index}
            className="bg-zinc-900/90 border border-green-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-green-400 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-green-200 uppercase">{arena.name}</h4>
                <button
                  onClick={() => playProceduralSound("tick")}
                  className="p-2 rounded bg-green-950 hover:bg-green-900 text-green-300 transition cursor-pointer"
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
