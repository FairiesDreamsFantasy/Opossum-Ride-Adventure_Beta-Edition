/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ShieldAlert, Volume2 } from "lucide-react";
import { playProceduralSound } from "../../../Sound/TTS";

export const FeralPigsVillainsView: React.FC = () => {
  const villains = [
    {
      name: "Rooting Razorback",
      appearance: "Large, muscular wild boars with bristling dark coats, sharp tusks, and muddy snouts.",
      behavior: "Roots up agricultural soil in crop fields, digging deep trenches that destabilize opossum steering.",
      countermeasure: "Jump over root trenches using the Spacebar and maintain steady lane trajectory.",
      threat: "Medium"
    },
    {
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
        {villains.map((villain, index) => (
          <div
            key={index}
            className="bg-zinc-900/90 border border-orange-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-orange-400 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-orange-200 uppercase">{villain.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orange-950 text-orange-300 border border-orange-800">
                    {villain.threat}
                  </span>
                  <button
                    onClick={() => playProceduralSound("chatter")}
                    className="p-2 rounded bg-orange-950 hover:bg-orange-900 text-orange-300 transition cursor-pointer"
                    title="Test Grunt"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed"><strong>Appearance:</strong> {villain.appearance}</p>
              <p className="text-xs text-zinc-300 leading-relaxed"><strong>Behavior:</strong> {villain.behavior}</p>
              <div className="text-[11px] space-y-1 pt-2 border-t border-zinc-800 font-mono text-amber-300">
                <p><strong>Countermeasure:</strong> {villain.countermeasure}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
