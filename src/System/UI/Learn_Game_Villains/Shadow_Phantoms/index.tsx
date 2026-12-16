/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Ghost, Volume2 } from "lucide-react";
import { playProceduralSound } from "../../../Sound/TTS";

export const ShadowPhantomsVillainsView: React.FC = () => {
  const villains = [
    {
      name: "Subterranean Phantom",
      appearance: "Translucent, glowing spectral opossums with neon cyan eyes haunting the deepest quartz caves.",
      behavior: "Flickers in and out of existence, creating acoustic illusions and disorienting echoes.",
      countermeasure: "Rely on screen reader auditory announcements ('R' key) rather than visual tracking.",
      threat: "Extreme"
    },
    {
      name: "Abyssal Echo Wraith",
      appearance: "Shrouded shadowy figures floating above cavern floors, absorbing ambient light.",
      behavior: "Creates cold drafts that temporarily reduce opossum acceleration speed.",
      countermeasure: "Activate high-warmth booster items and accelerate with ArrowUp / W.",
      threat: "High"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-cyan-950/20 border border-cyan-500/40 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-extrabold text-cyan-300 flex items-center gap-2 mb-2">
          <Ghost className="w-5 h-5 text-cyan-400" />
          <span>Shadow Phantoms Gallery</span>
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          Encountered only in the deepest subterranean caverns and temples, these spectral phantoms test auditory awareness and mental resolve.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {villains.map((villain, index) => (
          <div
            key={index}
            className="bg-zinc-900/90 border border-cyan-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-cyan-400 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-cyan-200 uppercase">{villain.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {villain.threat}
                  </span>
                  <button
                    onClick={() => playProceduralSound("chatter")}
                    className="p-2 rounded bg-cyan-950 hover:bg-cyan-900 text-cyan-300 transition cursor-pointer"
                    title="Test Spectral Sound"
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
