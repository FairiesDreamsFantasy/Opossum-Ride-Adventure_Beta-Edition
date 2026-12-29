/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Award, Sparkles, Volume2 } from "lucide-react";
import { playVillainAcousticPreview, VILLAIN_ACOUSTIC_PROFILES } from "../General";

export const MooseVillainsView: React.FC = () => {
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

  const handleTestSound = (villainId: string) => {
    if (stopPreviewRef.current) {
      stopPreviewRef.current();
      stopPreviewRef.current = null;
    }
    if (activeSoundId === villainId) {
      setActiveSoundId(null);
      return;
    }
    const stop = playVillainAcousticPreview(villainId, (isPlaying) => {
      setActiveSoundId(isPlaying ? villainId : null);
    });
    stopPreviewRef.current = stop;
  };

  const villains = [
    {
      id: "balthazar_moose",
      name: "Balthazar the Gold Moose",
      appearance: "A majestic, 7-foot tall legendary gold-coated bull moose with sprawling 8-foot antlers and glowing amber eyes. Ridden by malicious monkey commanders.",
      behavior: "Charges down the center lane with unstoppable momentum, shattering wooden barriers and clearing obstacles.",
      countermeasure: "Timing precise vertical jumps or hugging outer lane margins during his roar.",
      threat: "Maximum (Boss)"
    },
    {
      id: "joseph_moose",
      name: "Joseph the Sentinel Moose",
      appearance: "A robust dark brown bull moose with thick winter fur and silver-tipped antlers.",
      behavior: "Guards deep forest trails and mountain passes, blocking opossums from reaching high-value tick zones.",
      countermeasure: "Use Opossum Vocal Chatter to negotiate or outmaneuver via lateral lane strafing.",
      threat: "High"
    },
    {
      id: "charcoal_charging_moose",
      name: "Charcoal Charging Moose",
      appearance: "Sleek, dark grey-black charging moose bred for nocturnal forest raids.",
      behavior: "Strikes without warning from moonlit shadows, relying on sudden speed surges.",
      countermeasure: "Keep headlights or night-vision visual modes active to spot incoming shadows early.",
      threat: "High"
    },
    {
      id: "tristan_moose",
      name: "Tristan the Platinum Protester Moose",
      appearance: "An oversized 7-foot yearling bull moose with a shimmering platinum coat, green eyes, gleaming solid gold hooves, and a reddish-brown muzzle tip covering 10%.",
      behavior: "Unpredictably charges transport routes with extreme kinetic force, protesting authority with high-decibel yearling bellows.",
      countermeasure: "Keep high speed and execute precision parabolic jumps over his gold hooves; avoid center confrontation.",
      threat: "Very High"
    },
    {
      id: "wild_white_malicious_bull_cohort",
      name: "Malicious Wild White Bull Moose (16 Unnamed)",
      appearance: "Sixteen unmounted, unnamed malicious wild bull moose with pure white coats, brown muzzle tips covering 10% from the tip of the snout, black hooves, and bright cream antlers.",
      behavior: "Prowl wilderness and outdoor trails without names or monkey riders, rapidly accelerating into high-speed lane-intercepting charges on sight.",
      countermeasure: "Switch lanes cleanly before contact or execute a well-timed high jump over unmounted wild bulls to flatten and smash them (+100 pts).",
      threat: "Very High"
    },
    {
      id: "wild_white_malicious_cow_cohort",
      name: "Malicious Wild White Cow Moose (16 Unnamed)",
      appearance: "Sixteen unmounted, unnamed malicious wild cow moose with pure white coats, pink muzzle tips covering 10% from the tip of the snout (strictly females only), pink hooves, and no antlers.",
      behavior: "Relentless unnamed wild cows exhibiting aggressive flanking and rapid lane-switching pursuit when startled near opossum trails.",
      countermeasure: "Watch for high-agility lane switches and jump above their pink hooves to evade or smash unmounted wild cows cleanly.",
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
          The majestic 7-foot gold, brown, and platinum bull moose serve as titanic threats and mounts for malicious monkey commanders. Encountering these massive beasts requires ultimate reflex control.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {villains.map((villain) => {
          const profile = VILLAIN_ACOUSTIC_PROFILES[villain.id];
          const isPlaying = activeSoundId === villain.id;

          return (
            <div
              key={villain.id}
              className="bg-zinc-900/90 border border-amber-700/60 rounded-xl p-5 flex flex-col justify-between shadow-md hover:border-amber-400 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-amber-200 uppercase">{villain.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                      {villain.threat}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleTestSound(villain.id)}
                      className={`px-2.5 py-1.5 rounded transition cursor-pointer flex items-center gap-1.5 text-xs font-bold min-h-[34px] ${
                        isPlaying
                          ? "bg-amber-400 text-zinc-950 shadow-[0_0_12px_rgba(251,191,36,0.5)] animate-pulse"
                          : "bg-amber-950 hover:bg-amber-900 text-amber-300"
                      }`}
                      title={
                        isPlaying
                          ? "Playing authentic bio-acoustic preview..."
                          : profile?.buttonLabel || `Play sound: ${villain.name}`
                      }
                      aria-label={`Test authentic sound for ${villain.name}`}
                    >
                      <Volume2 className={`w-4 h-4 ${isPlaying ? "animate-bounce" : ""}`} />
                      <span className="text-[11px] font-semibold">{isPlaying ? "Playing..." : "Test Sound"}</span>
                    </button>
                  </div>
                </div>

                {profile && (
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/30 text-[10px] font-mono text-amber-300/90 max-w-full">
                    <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                    <span className="truncate">{profile.acousticSummary}</span>
                  </div>
                )}

                <p className="text-xs text-zinc-300 leading-relaxed"><strong>Appearance:</strong> {villain.appearance}</p>
                <p className="text-xs text-zinc-300 leading-relaxed"><strong>Behavior:</strong> {villain.behavior}</p>
                <div className="text-[11px] space-y-1 pt-2 border-t border-zinc-800 font-mono text-amber-300">
                  <p><strong>Countermeasure:</strong> {villain.countermeasure}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
