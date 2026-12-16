/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import type { ArenaGenerationMeta } from "../../../../AI/External/Gemini/Smart_Arenas";

export interface ArenaLoadingOverlayProps {
  progressPercent: number;
  loadingStatus: string;
  modelName?: string;
  meta?: ArenaGenerationMeta | null;
  isError?: boolean;
}

function formatElapsedTime(elapsedMs?: number): string {
  const totalSec = Math.max(0, Math.floor((elapsedMs || 0) / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Animated "Now Loading" screen for AI-generated arena creation.
 * Driven by real NDJSON streaming progress, elapsed time, and active model telemetry.
 */
export const ArenaLoadingOverlay: React.FC<ArenaLoadingOverlayProps> = ({
  progressPercent,
  loadingStatus,
  modelName = "Gemini 4 Hydrogen",
  meta = null,
  isError = false
}) => {
  const inErrorState = isError || meta?.phase === "error";
  const currentPercent = inErrorState
    ? 0
    : Math.min(100, Math.max(0, Math.round(progressPercent)));
  const activeModelDisplay = meta?.activeModel || modelName;
  const elapsedDisplay = formatElapsedTime(meta?.elapsedMs);
  const charsDisplay =
    typeof meta?.charsReceived === "number" && meta.charsReceived > 0
      ? `${meta.charsReceived.toLocaleString()} chars`
      : null;

  return (
    <div 
      className={`absolute inset-0 bg-black/85 backdrop-blur-md z-40 flex flex-col justify-between p-4 sm:p-6 font-mono border ${inErrorState ? "border-amber-700/80" : "border-green-950/80"} shadow-2xl overflow-hidden`}
      role="status"
      aria-live="polite"
      aria-label={`Arena Loading: ${currentPercent}% - ${loadingStatus}`}
    >
      {/* Top Header Section */}
      <div className={`w-full flex items-center justify-between border-b ${inErrorState ? "border-amber-800/60" : "border-green-900/60"} pb-3`}>
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${inErrorState ? "bg-amber-500" : "bg-green-500 animate-ping"}`} />
          <h2 className={`text-sm sm:text-base font-bold uppercase tracking-widest ${inErrorState ? "text-amber-300" : "text-green-400"} filter drop-shadow-[0_0_6px_rgba(34,197,94,0.5)]`}>
            {inErrorState ? "ARENA FALLBACK ACTIVE" : "NOW LOADING ARENA"}
          </h2>
        </div>
        <div className={`px-2.5 py-1 border rounded text-[10px] font-semibold uppercase tracking-wider ${inErrorState ? "bg-amber-950/80 border-amber-700/60 text-amber-300" : "bg-green-950/80 border-green-700/60 text-green-300"}`}>
          {meta ? `Attempt ${meta.attempt}/${meta.maxAttempts} • ${elapsedDisplay}` : "Gemini Stream Active"}
        </div>
      </div>

      {/* Center Animated Radar / Topological Schematic */}
      <div className="my-auto flex flex-col items-center justify-center text-center px-2 py-4">
        <div className={`relative w-28 h-28 sm:w-36 sm:h-36 mb-4 flex items-center justify-center border ${inErrorState ? "border-amber-700/80" : "border-green-800/80"} rounded-full bg-black/60 shadow-[0_0_20px_rgba(34,197,94,0.15)] overflow-hidden`}>
          <div className="absolute inset-2 rounded-full border border-green-900/40" />
          <div className="absolute inset-6 rounded-full border border-green-900/30" />
          <div className="absolute inset-0 border-t border-green-800/40" />
          <div className="absolute inset-0 border-l border-green-800/40" />
          
          {!inErrorState && (
            <div className="absolute inset-0 animate-spin origin-center opacity-60">
              <div className="w-1/2 h-1/2 bg-gradient-to-br from-green-500/40 to-transparent origin-bottom-right" />
            </div>
          )}

          <div className={`w-4 h-4 rounded-full z-10 ${inErrorState ? "bg-amber-400" : "bg-green-400 animate-pulse filter drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]"}`} />
        </div>

        {/* Dynamic Status Display */}
        <p className={`text-xs sm:text-sm font-semibold uppercase tracking-wider mb-1 max-w-md ${inErrorState ? "text-amber-300" : "text-green-300 animate-pulse"}`}>
          {loadingStatus || "Synthesizing Arena Blueprint..."}
        </p>
        <p className="text-[11px] text-green-600/90 font-mono tracking-tight">
          [Model: {activeModelDisplay} | Elapsed: {elapsedDisplay}{charsDisplay ? ` | Stream: ${charsDisplay}` : " | Liveness Watchdog Active"}]
        </p>
      </div>

      {/* Bottom Progress Bar Section */}
      <div className="w-full bg-black/90 p-3 border border-green-900/60 rounded-lg shadow-inner">
        <div className={`flex justify-between items-center mb-1.5 text-xs ${inErrorState ? "text-amber-400" : "text-green-400"}`}>
          <span className="font-bold uppercase tracking-wider">
            {inErrorState ? "Interrupted — Local Fallback Ready" : meta?.phase === "retrying" ? "Adaptive Recovery" : "Progress Status"}
          </span>
          <span className={`font-bold font-mono ${inErrorState ? "text-amber-300" : "text-green-300"}`}>
            {inErrorState ? "HALTED" : `${currentPercent}%`}
          </span>
        </div>

        <div className={`w-full h-3.5 bg-zinc-950 border ${inErrorState ? "border-amber-800/80" : "border-green-800/80"} rounded-full p-0.5 shadow-[0_0_10px_rgba(34,197,94,0.2)] overflow-hidden`}>
          <div 
            className={`h-full rounded-full transition-all duration-300 ease-out ${inErrorState ? "bg-amber-500/80" : "bg-gradient-to-r from-emerald-600 via-green-400 to-lime-300 shadow-[0_0_8px_rgba(74,222,128,0.8)]"}`}
            style={{ width: `${inErrorState ? 100 : currentPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};
