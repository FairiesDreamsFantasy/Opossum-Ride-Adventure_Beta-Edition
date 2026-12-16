/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Award, Volume2 } from "lucide-react";
import { playProceduralSound } from "../../../Sound/TTS";

export const MooseVillainsView: React.FC = () => {
  const villains = [
    {
      name: "Balthazar the Gold Moose",
      appearance: "A majestic, 7-foot tall legendary gold-coated bull moose with sprawling 8-foot antlers and glowing amber eyes. Ridden by malicious monkey commanders.",
      behavior: "Charges down the center lane with unstoppable momentum, shattering wooden barriers and clearing obstacles.",
      countermeasure: "Timing precise vertical jumps or hugging outer lane margins during his roar.",
      threat: "Maximum (Boss)"
    },
    {
      name: "Joseph the Sentinel Moose",
      appearance: "A robust dark brown bull moose with thick winter fur and silver-tipped antlers.",
      behavior: "Guards deep forest trails and mountain passes, blocking opossums from reaching high-value tick zones.",
      countermeasure: "Use Opossum Vocal Chatter to negotiate or outmaneuver via lateral lane strafing.",
      threat: "High"
    },
    {
      name: "Charcoal Charging Moose",
      appearance: "Sleek, dark grey-black charging moose bred for nocturnal forest raids.",
      behavior: "Strikes without warning from moonlit shadows, relying on sudden speed surges.",
      countermeasure: "Keep headlights or night-vision visual modes active to spot incoming shadows early.",
      threat: "High"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-amber-950/20 border border-amber-500/40 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-extrabold text-amber-300 flex items-center gap-2 mb-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span>Balthazar & Gold Moose Gallery</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          The majestic 7-foot gold and brown bull moose serve as titanic mounts for malicious monkey commanders. Encountering Balthazar requires ultimate reflex control.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {villains.map((villain, index) => (
          <div
            key={index}
            className="bg-zinc-900/90 border border-amber-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-amber-400 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-amber-200 uppercase">{villain.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                    {villain.threat}
                  </span>
                  <button
                    onClick={() => playProceduralSound("tick")}
                    className="p-2 rounded bg-amber-950 hover:bg-amber-900 text-amber-300 transition cursor-pointer"
                    title="Test Moose Call"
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
