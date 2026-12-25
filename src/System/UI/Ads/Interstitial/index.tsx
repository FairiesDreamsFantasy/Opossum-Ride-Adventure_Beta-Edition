/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from "react";
import { playProceduralSound } from "../../../Sound/TTS";

declare const __OPOSSUM_AD_FREE_BUILD__: boolean;

interface InterstitialAdProps {
  onAdComplete: () => void;
}

const AdFreeInterstitialPassThrough: React.FC<InterstitialAdProps> = ({ onAdComplete }) => {
  useEffect(() => {
    onAdComplete();
  }, [onAdComplete]);

  return null;
};

const AD_TOTAL_SECONDS = 120;
const AD_SKIP_SECONDS = 30;

const LiveInterstitialAd: React.FC<InterstitialAdProps> = ({ onAdComplete }) => {
  const [timeLeft, setTimeLeft] = useState(AD_TOTAL_SECONDS);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const scriptElementRef = useRef<HTMLScriptElement | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const onAdCompleteRef = useRef(onAdComplete);
  const completedRef = useRef(false);

  useEffect(() => {
    onAdCompleteRef.current = onAdComplete;
  }, [onAdComplete]);

  const isOfflineRuntime =
    typeof window !== "undefined" &&
    (window.location.protocol === "file:" ||
      (typeof window.navigator !== "undefined" && window.navigator.onLine === false));

  const canSkip = secondsElapsed >= AD_SKIP_SECONDS;

  const finishAd = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onAdCompleteRef.current();
  };

  useEffect(() => {
    if (isOfflineRuntime) {
      finishAd();
      return;
    }

    startTimeRef.current = Date.now();
    completedRef.current = false;

    const updateTimer = () => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const clampedElapsed = Math.min(AD_TOTAL_SECONDS, Math.max(0, elapsed));
      const remaining = Math.max(0, AD_TOTAL_SECONDS - clampedElapsed);
      setSecondsElapsed(clampedElapsed);
      setTimeLeft(remaining);
      if (remaining === 0) {
        clearInterval(interval);
        finishAd();
      }
    };

    const interval = setInterval(updateTimer, 500);

    // Dynamic insertion of Revive Adserver async script strictly per request
    if (!scriptElementRef.current) {
      const script = document.createElement("script");
      script.async = true;
      script.src = "//ads.fairiesdreamsfantasy.com/adserver/www/delivery/asyncjs.php";
      document.body.appendChild(script);
      scriptElementRef.current = script;

      // Also support triggering revive reload logic if it exists
      try {
        const windowWithRevive = window as any;
        if (windowWithRevive.reviveAsync) {
          // If already loaded, refresh
          windowWithRevive.reviveAsync.detect();
        }
      } catch (err) {
        console.warn("Revive re-detect warning:", err);
      }
    }

    return () => {
      clearInterval(interval);
      if (scriptElementRef.current) {
        scriptElementRef.current.remove();
        scriptElementRef.current = null;
      }
    };
  }, [isOfflineRuntime]);

  const handleSkip = () => {
    if (canSkip) {
      playProceduralSound("chatter");
      finishAd();
    }
  };

  const minsRemaining = Math.floor(timeLeft / 60);
  const secsRemaining = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="min-h-screen bg-black text-green-400 font-sans flex flex-col justify-between items-center p-6 md:p-12 relative overflow-hidden">
      {/* Background ambient details */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900/40 via-black to-black pointer-events-none" />

      {/* Aesthetic grid header */}
      <div className="text-center w-full max-w-xl z-10 mt-4">
        <h2 className="text-lg md:text-xl font-bold uppercase tracking-wider text-green-200 animate-pulse">
          Preparing Opossum Ride Adventure
        </h2>
        <div className="h-0.5 w-16 bg-green-900/60 mx-auto mt-2 rounded" />
      </div>

      {/* Ad Box Layout strictly incorporating client's requested nodes with precise classes */}
      <div className="w-full max-w-2xl bg-zinc-950/80 border border-green-900/40 rounded-lg p-6 md:p-10 z-10 shadow-[0_0_40px_rgba(0,0,0,0.8)] relative flex flex-col items-center justify-center min-h-[300px]">
        {/* Strictly matching requested HTML structure */}
        <h5 style={{ textAlign: "center", display: "block" }} className="text-zinc-400 text-xs uppercase tracking-widest font-mono mb-4">
          Advertisement
        </h5>

        <div style={{ textAlign: "center", display: "block" }} className="w-full min-h-[160px] flex flex-col items-center justify-center border border-zinc-900 rounded bg-black/60 p-4">
          {/* Revive Adserver Asynchronous JS Tag - Generated with Revive Adserver v6.0.8 */}
          <ins 
            data-revive-zoneid="15" 
            data-revive-id="fe1f19a638c05881542e31deb5ef01ad"
            className="block text-zinc-600 text-[10px] font-mono leading-relaxed"
          >
            [Loading Advertisement Zone 15...]
          </ins>
          
          {/* Prompting user that external adserver might be loading async */}
          <p className="text-[10px] text-green-700 font-mono mt-4 uppercase tracking-wider">
            Ads are served via ads.fairiesdreamsfantasy.com
          </p>
        </div>

        {/* Dynamic visual indicator for skip and auto-continue timers */}
        <div className="w-full mt-6 text-center space-y-1">
          <div className="text-xs font-mono text-green-500">
            {canSkip ? (
              <span className="text-green-400 font-bold uppercase">
                Skip availability active!
              </span>
            ) : (
              <span>
                Please standby &bull; Skip unlocks in <strong className="text-green-300 font-bold text-sm">{Math.max(0, AD_SKIP_SECONDS - secondsElapsed)}s</strong>
              </span>
            )}
          </div>
          <div className="text-[11px] font-mono text-zinc-400" aria-live="off">
            Game starts automatically in {minsRemaining}:{secsRemaining}
          </div>
        </div>
      </div>

      {/* Button Section containing Skip Ad strictly */}
      <div className="w-full text-center z-10 mb-6 flex flex-col items-center gap-1">
        <button
          onClick={handleSkip}
          disabled={!canSkip}
          className={`cursor-pointer px-8 py-3.5 rounded font-mono font-bold uppercase tracking-widest text-sm transition-all duration-300 ${
            canSkip
              ? "bg-green-500 text-black hover:bg-green-400 active:scale-95 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
              : "bg-zinc-900 text-zinc-600 border border-zinc-850 cursor-not-allowed opacity-50"
          }`}
          style={{ minHeight: "44px" }}
        >
          {canSkip ? "Skip Ad" : `Skip in ${Math.max(0, AD_SKIP_SECONDS - secondsElapsed)} s`}
        </button>
      </div>
    </div>
  );
};

export const InterstitialAd: React.FC<InterstitialAdProps> = ({ onAdComplete }) => {
  if (__OPOSSUM_AD_FREE_BUILD__) {
    return <AdFreeInterstitialPassThrough onAdComplete={onAdComplete} />;
  }
  return <LiveInterstitialAd onAdComplete={onAdComplete} />;
};
