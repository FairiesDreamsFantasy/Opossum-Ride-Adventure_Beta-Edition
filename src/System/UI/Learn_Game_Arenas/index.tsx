/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ArenaTabControl, ArenaCategory } from "./Tab_Control";
import { GardensArenasView } from "./Gardens";
import { CavesArenasView } from "./Caves";
import { TemplesArenasView } from "./Temples";
import { CropFieldsArenasView } from "./Crop_Fields";
import { WildernessArenasView } from "./Wilderness";
import { ARENAS_ROOM_CONFIG } from "./General";
import { Sparkles, ArrowLeft, Play } from "lucide-react";
import { playProceduralSound } from "../../Sound/TTS";

export * from "./General";
export * from "./Tab_Control";
export * from "./Gardens";
export * from "./Caves";
export * from "./Temples";
export * from "./Crop_Fields";
export * from "./Wilderness";

interface LearnGameArenasProps {
  onBackToLanding: () => void;
  onStartGame: () => void;
}

export const LearnGameArenas: React.FC<LearnGameArenasProps> = ({
  onBackToLanding,
  onStartGame
}) => {
  const [activeTab, setActiveTab] = useState<ArenaCategory>("gardens");

  const handleStartGame = () => {
    playProceduralSound("chatter");
    onStartGame();
  };

  return (
    <div
      id="Learn_Game_Arenas_Master_Container"
      className="relative min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between overflow-x-hidden font-sans selection:bg-amber-400 selection:text-zinc-950"
    >
      {/* Background Aesthetic Layer: Cathedral Arches, Ceramic Tiles */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-72 bg-gradient-to-b from-[#0b0c2a] via-[#141842] to-transparent opacity-90">
          <div className="absolute top-6 right-12 w-14 h-14 rounded-full bg-amber-100/90 shadow-[0_0_40px_rgba(254,243,199,0.7)] flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-[#111335] translate-x-1 -translate-y-1" />
          </div>
          <div className="absolute top-10 left-20 w-1.5 h-1.5 rounded-full bg-amber-100 animate-pulse" />
          <div className="absolute top-20 left-1/4 w-1 h-1 rounded-full bg-amber-200" />
        </div>

        <div className="absolute top-24 inset-x-0 h-80 opacity-25 flex justify-around">
          {[1, 2, 3, 4].map((arch) => (
            <div
              key={arch}
              className="w-48 sm:w-64 h-80 border-t-8 border-x-4 border-amber-500/40 rounded-t-full bg-gradient-to-b from-emerald-950/40 to-transparent"
            />
          ))}
        </div>

        <div
          className="absolute bottom-0 inset-x-0 h-[65%] opacity-35"
          style={{
            backgroundImage: `
              linear-gradient(45deg, ${ARENAS_ROOM_CONFIG.tileColors.primary} 25%, transparent 25%),
              linear-gradient(-45deg, ${ARENAS_ROOM_CONFIG.tileColors.primary} 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, ${ARENAS_ROOM_CONFIG.tileColors.secondary} 75%),
              linear-gradient(-45deg, transparent 75%, ${ARENAS_ROOM_CONFIG.tileColors.secondary} 75%)
            `,
            backgroundSize: "60px 60px",
            backgroundPosition: "0 0, 0 30px, 30px -30px, -30px 0px",
            borderTop: `4px solid ${ARENAS_ROOM_CONFIG.tileColors.border}`
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-zinc-950/85 to-zinc-950/95" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex-1 flex flex-col max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6">
        
        {/* Top Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b-2 border-amber-400/50 bg-zinc-950/70 backdrop-blur-md rounded-xl p-4 shadow-lg mb-6">
          <div className="flex items-center gap-3">
            <button
              id="btn-return-landing-header"
              type="button"
              onClick={onBackToLanding}
              aria-label="Return to Opossum Ride Adventure Landing Page"
              className="cursor-pointer group px-4 py-2.5 rounded-lg bg-zinc-900 border-2 border-amber-400/60 hover:border-amber-300 text-amber-300 hover:text-amber-200 transition-all duration-200 min-h-[44px] flex items-center gap-2 text-sm font-bold shadow-md focus:outline-none focus:ring-2 focus:ring-amber-300"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Opossum Ride Adventure</span>
            </button>
            <span className="hidden sm:inline-block text-zinc-600">|</span>
            <div className="hidden sm:block">
              <h1 className="text-xl font-extrabold text-amber-300 tracking-wide flex items-center gap-2">
                <span>🏰</span> {ARENAS_ROOM_CONFIG.title}
              </h1>
              <p className="text-xs text-zinc-400">
                {ARENAS_ROOM_CONFIG.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-start-game-header"
              type="button"
              onClick={handleStartGame}
              aria-label="Start Opossum Ride Adventure Game"
              className="cursor-pointer px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-extrabold text-sm tracking-wide uppercase transition-all duration-200 min-h-[44px] flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.35)] focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Game</span>
            </button>
          </div>
        </header>

        {/* Banner */}
        <section
          aria-label="Arenas Overview Banner"
          className="mb-6 bg-gradient-to-r from-amber-950/60 via-zinc-900/80 to-emerald-950/60 border border-amber-400/40 rounded-xl p-4 sm:p-5 shadow-lg backdrop-blur-md"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <h2 className="text-sm font-bold uppercase tracking-widest text-amber-300">
                  Comprehensive 3D Arena Directory
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Explore all mathematical arenas, from botanical mazes and crystal caves to gilded temples, agricultural crop fields, and rugged mountain wilderness.
              </p>
            </div>
          </div>
        </section>

        {/* Main Arena Tab Display Area */}
        <main
          id="Learn_Game_Arenas_Interactive_Container"
          className="flex-1 bg-gradient-to-b from-zinc-900 via-zinc-950 to-zinc-900 text-zinc-100 rounded-2xl p-4 sm:p-7 shadow-[0_10px_35px_rgba(0,0,0,0.6)] border-4 border-amber-400 relative"
          style={{
            boxShadow: "0 0 0 3px #18181b, 0 10px 40px rgba(0,0,0,0.8)"
          }}
        >
          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-600" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-600" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-600" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-600" />

          <div className="text-center mb-6">
            <span className="text-[11px] font-bold tracking-widest uppercase text-amber-300 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-500/40">
              Interactive Arena Explorer
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-200 mt-2 tracking-tight">
              Select Arena Category
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mx-auto mt-1">
              Browse world attributes, environmental hazards, tick distributions, and visual themes.
            </p>
          </div>

          <ArenaTabControl activeTab={activeTab} onTabChange={setActiveTab} />

          <div className="mt-6">
            {activeTab === "gardens" && <GardensArenasView />}
            {activeTab === "caves" && <CavesArenasView />}
            {activeTab === "temples" && <TemplesArenasView />}
            {activeTab === "crop_fields" && <CropFieldsArenasView />}
            {activeTab === "wilderness" && <WildernessArenasView />}
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-950/80 border border-amber-400/30 rounded-xl p-4 backdrop-blur-md">
          <div className="text-xs text-zinc-400 text-center sm:text-left">
            <span>Press </span>
            <kbd className="px-1.5 py-0.5 bg-zinc-800 text-amber-300 rounded border border-zinc-700 font-mono text-[11px]">
              Ctrl
            </kbd>
            <span> at any time to immediately cancel all active speech announcements.</span>
          </div>

          <button
            id="btn-start-game-footer"
            type="button"
            onClick={handleStartGame}
            aria-label="Start Playing Opossum Ride Adventure"
            className="w-full sm:w-auto px-8 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-zinc-950 font-black text-sm tracking-wider uppercase transition-all duration-200 min-h-[44px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(251,191,36,0.4)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-300"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start Game</span>
          </button>
        </footer>

      </div>
    </div>
  );
};

export default LearnGameArenas;
