/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import { playProceduralSound } from "../../Sound/TTS";
import { loadGameSave, GameSaveState } from "../../../System/Utilities/persistence";
import { ExternalAIModal } from "../../AI/External";
import { TouchscreenCommandsModal } from "../Modal/Touchscreen_Commands";
import { useMobilePortraitPhone } from "../../Keyboards_and_Controllers/Device_Detection";
import opossumRideIllustration from "../../../assets/images/Opossum_Ride_Illustration.png";

import { SystemRegistry } from "../../Registry";
import { VersionRegistry } from "../../Registry/Version";

declare const __OPOSSUM_AD_FREE_BUILD__: boolean | undefined;

interface LandingPageProps {
  onStartGame: () => void;
  onLearnGameSounds?: () => void;
  onLearnGameArenas?: () => void;
  onLearnGameVillains?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartGame, onLearnGameSounds, onLearnGameArenas, onLearnGameVillains }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showCommandsModal, setShowCommandsModal] = useState(false);
  const [showTouchCommandsModal, setShowTouchCommandsModal] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [saveState, setSaveState] = useState<GameSaveState | null>(null);
  const [downloadingArchive, setDownloadingArchive] = useState<"readyToPlay" | "adFreeSource" | null>(null);
  const [downloadStatus, setDownloadStatus] = useState<{
    key: "readyToPlay" | "adFreeSource";
    text: string;
    isError: boolean;
  } | null>(null);
  const { isMobilePortraitPhone } = useMobilePortraitPhone();

  const [currentCstDate, setCurrentCstDate] = useState(VersionRegistry.date);
  const [currentCstTime, setCurrentCstTime] = useState(VersionRegistry.time);

  useEffect(() => {
    loadGameSave().then((data) => {
      setSaveState(data);
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentCstDate(VersionRegistry.date);
      setCurrentCstTime(VersionRegistry.time);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Procedural retro vector landscape animation loop
  useEffect(() => {
    let animationFrameId: number;
    let offset = 0;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Dynamic resize to fit container
      const rect = canvas.parentElement?.getBoundingClientRect();
      const width = rect?.width || 800;
      const height = rect?.height || 260;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      ctx.fillStyle = "#000000"; // Matte Ultra-Black
      ctx.fillRect(0, 0, width, height);

      // Stars
      ctx.fillStyle = "#22c55e"; // Light Green star glows
      for (let i = 0; i < 15; i++) {
        const sx = ((i * 12345 + 500) % width);
        const sy = ((i * 54321) % (height - 80));
        ctx.fillRect(sx, sy, 2, 2);
      }

      // Draw wireframe rolling mountains/hills in background
      ctx.strokeStyle = "#166534"; // Dark forest green lines
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 10) {
        // High-precision mathematical waves
        const y = (height - 70) - Math.sin((x + offset * 1.5) * 0.006) * 35 - Math.cos((x - offset) * 0.01) * 15;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw pathway lanes receding with automated steering layout
      ctx.strokeStyle = "#22c55e"; // Light green lanes
      ctx.lineWidth = 1;
      const centerY = height - 20;
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();

      // Retro grid vertical divisions
      ctx.strokeStyle = "#15803d";
      for (let x = -50; x < width + 100; x += 80) {
        const gx = x - (offset % 80);
        ctx.beginPath();
        ctx.moveTo(gx, centerY);
        ctx.lineTo(gx + 30, height);
        ctx.stroke();
      }

      // Draw a charming vector cartoon opossum running procedurally
      const opossumX = width / 2 - 40;
      const opossumY = centerY - 15 + Math.sin(offset * 0.2) * 3;
      
      // Tail (Pink, coiled)
      ctx.strokeStyle = "#ffb6c1"; // light pink
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(opossumX - 20, opossumY + 2, 10, 0, Math.PI * 1.5, false);
      ctx.stroke();

      // Body (Gray, oval)
      ctx.fillStyle = "#888888"; // Gray fur
      ctx.beginPath();
      ctx.ellipse(opossumX, opossumY, 24, 15, 0, 0, Math.PI * 2);
      ctx.fill();

      // Nose / snout (Pink tip)
      ctx.fillStyle = "#ffb6c1";
      ctx.beginPath();
      ctx.arc(opossumX + 32, opossumY - 2, 4, 0, Math.PI * 2);
      ctx.fill();

      // White face paint
      ctx.fillStyle = "#f3f4f6";
      ctx.beginPath();
      ctx.moveTo(opossumX + 12, opossumY - 8);
      ctx.lineTo(opossumX + 31, opossumY - 2);
      ctx.lineTo(opossumX + 16, opossumY + 8);
      ctx.closePath();
      ctx.fill();

      // Blue eye
      ctx.fillStyle = "#3b82f6";
      ctx.beginPath();
      ctx.arc(opossumX + 22, opossumY - 3, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Ears (Pink interior, dark edge)
      ctx.fillStyle = "#111827";
      ctx.beginPath();
      ctx.arc(opossumX + 2, opossumY - 14, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffb6c1";
      ctx.beginPath();
      ctx.arc(opossumX + 2, opossumY - 14, 4, 0, Math.PI * 2);
      ctx.fill();

      // Scuttling little feet
      ctx.strokeStyle = "#ffb6c1";
      ctx.lineWidth = 2.5;
      const legOffset = Math.sin(offset * 0.2) * 6;
      ctx.beginPath();
      // Front legs
      ctx.moveTo(opossumX + 10, opossumY + 12);
      ctx.lineTo(opossumX + 10 + legOffset, opossumY + 20);
      ctx.moveTo(opossumX - 10, opossumY + 12);
      ctx.lineTo(opossumX - 10 - legOffset, opossumY + 20);
      ctx.stroke();

      offset += 1.8;
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const { LandingPage: registry } = SystemRegistry;
  const isOfflineAdFreeZipBuild =
    (typeof __OPOSSUM_AD_FREE_BUILD__ !== "undefined" && __OPOSSUM_AD_FREE_BUILD__ === true) ||
    (typeof window !== "undefined" && window.location.protocol === "file:");

  const isOfflineOrAdFreeBuild =
    isOfflineAdFreeZipBuild ||
    (typeof window !== "undefined" &&
      typeof window.navigator !== "undefined" &&
      window.navigator.onLine === false);

  const resolveArchiveHref = (relativeUrl: string, fileName: string) => {
    if (isOfflineOrAdFreeBuild) {
      return `${registry.archiveRegistry.hostedBetaBaseUrl}/${fileName}`;
    }
    const separator = relativeUrl.includes("?") ? "&" : "?";
    return `${relativeUrl}${separator}v=${encodeURIComponent(VersionRegistry.current)}&fmt=5`;
  };

  const handleArchiveDownload = async (
    event: React.MouseEvent<HTMLAnchorElement>,
    key: "readyToPlay" | "adFreeSource",
    relativeUrl: string,
    fileName: string
  ) => {
    playProceduralSound("tick");

    if (isOfflineOrAdFreeBuild) {
      return;
    }

    // Fetch inside the authenticated app context so preview-iframe session cookies are attached.
    // Direct top-level <a href> downloads omit partitioned cookies and receive the 11 KB /__cookie_check.html wall.
    event.preventDefault();
    if (downloadingArchive !== null) {
      return;
    }

    setDownloadingArchive(key);
    setDownloadStatus({ key, text: "Preparing verified archive...", isError: false });

    try {
      const url = resolveArchiveHref(relativeUrl, fileName);
      const response = await fetch(url, {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}.`);
      }

      const contentType = (response.headers.get("content-type") || "").toLowerCase();
      if (contentType.includes("text/html") || contentType.includes("application/json")) {
        throw new Error("Received a web page instead of the ZIP archive.");
      }

      const buffer = await response.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      if (bytes.byteLength < 22) {
        throw new Error("Downloaded archive was empty or truncated.");
      }

      const view = new DataView(buffer);
      const startSig = view.getUint32(0, true);
      if (startSig !== 0x04034b50 && startSig !== 0x06054b50) {
        throw new Error("Downloaded file did not start with a valid ZIP header.");
      }

      const minPos = Math.max(0, bytes.byteLength - 65557);
      let hasEocd = false;
      for (let i = bytes.byteLength - 22; i >= minPos; i--) {
        if (view.getUint32(i, true) === 0x06054b50) {
          hasEocd = true;
          break;
        }
      }
      if (!hasEocd) {
        throw new Error("Downloaded ZIP archive appears incomplete.");
      }

      const blob = new Blob([buffer], { type: "application/zip" });
      const blobUrl = URL.createObjectURL(blob);
      const tempLink = document.createElement("a");
      tempLink.href = blobUrl;
      tempLink.download = fileName;
      tempLink.rel = "noopener";
      document.body.appendChild(tempLink);
      tempLink.click();
      tempLink.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);

      const sizeMb = (bytes.byteLength / (1024 * 1024)).toFixed(2);
      setDownloadStatus({
        key,
        text: `Saved verified ZIP (${sizeMb} MB).`,
        isError: false
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Download failed.";
      setDownloadStatus({
        key,
        text: message,
        isError: true
      });
    } finally {
      setDownloadingArchive(null);
    }
  };

  const handleStart = () => {
    playProceduralSound("chatter");
    onStartGame();
  };

  return (
    <div className="min-h-dvh bg-black text-green-400 font-sans flex flex-col">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col flex-grow">
        {/* LANDING PAGE HEADER */}
        <header
          className={`pb-4 border-b border-green-900 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 ${
            isOfflineAdFreeZipBuild ? "mb-6" : ""
          }`}
        >
          <h1 className="text-[clamp(1.75rem,3.6vw,3rem)] font-extrabold tracking-tight text-green-300 leading-[1.08] text-balance">
            Beta Edition of {registry.metadata.title}
          </h1>
        </header>

        {/* NAVIGATION & SEARCH (server-hosted build only; omitted in offline ad-free ZIP) */}
        {!isOfflineAdFreeZipBuild && (
        <nav
          id="Navigation"
          aria-label="Primary navigation"
          className="border-b border-green-900/70 py-3 mb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3"
        >
          <ul
            id="Horizontal_Navigation_Bar"
            className="flex flex-wrap items-center justify-start gap-x-5 gap-y-2"
          >
            {registry.navigation.links.map((link, idx) => (
              <li
                key={idx}
                className={`list-none ${link.border ? "sm:border-l sm:border-green-900 sm:pl-5" : ""}`}
              >
                <a
                  href={link.url}
                  className="text-xs sm:text-sm text-green-400 hover:text-white transition-colors duration-150 whitespace-nowrap underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <form
            id="Search_Form"
            action={registry.navigation.search.action}
            method="get"
            className="flex items-center gap-2 w-full lg:w-auto"
            onSubmit={(e) => {
              if (!searchQuery.trim()) {
                e.preventDefault();
              }
            }}
          >
            <label htmlFor="search_input" className="sr-only">Search Arcade</label>
            <input
              id="search_input"
              type="search"
              name="q"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={registry.navigation.search.placeholder}
              className="bg-zinc-950 border border-green-800 px-3 py-2 text-xs text-white placeholder:text-green-700 focus:outline-none focus:border-green-400 flex-1 lg:w-56 min-w-0 min-h-[40px]"
            />
            <button
              type="submit"
              className="cursor-pointer bg-green-900/80 border border-green-700 hover:bg-green-800 transition-colors duration-150 px-3.5 py-2 text-xs text-green-100 font-semibold whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Search
            </button>
            <button
              type="reset"
              onClick={() => setSearchQuery("")}
              className="cursor-pointer bg-transparent border border-zinc-800 hover:border-zinc-600 transition-colors duration-150 px-3 py-2 text-xs text-zinc-300 font-medium whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Clear
            </button>
          </form>
        </nav>
        )}

        {/* MAIN CONTENT */}
        <main className="flex-grow w-full flex flex-col gap-8">
          {/* FLAT RESPONSIVE HERO SPLIT */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div
              id="Image_Frame"
              className="lg:col-span-6 w-full relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] border border-green-900 bg-black overflow-hidden"
            >
              <canvas
                ref={canvasRef}
                aria-label="Beta Edition of Opossum Ride Adventure Game View"
                title="Beta Edition of Opossum Ride Adventure Game View"
                className="absolute inset-0 w-full h-full block opacity-35"
              />
              <img
                src={opossumRideIllustration}
                alt="Fairy-Rider wearing a blue onesie riding on the back of an opossum in a glowing green synthwave forest"
                className="absolute inset-0 w-full h-full object-cover opacity-90 z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-4 py-3 z-20">
                <p className="text-xs font-mono tracking-wide text-green-300 font-semibold">
                  {registry.metadata.subtitle}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <p className="text-base sm:text-lg font-medium text-green-100 leading-relaxed max-w-[68ch]">
                  {registry.metadata.description}
                </p>
                <p className="text-green-400 leading-relaxed text-sm max-w-[68ch]">
                  {registry.metadata.extendedDescription}
                </p>
                <p className="text-green-300/90 leading-relaxed text-sm pt-2 border-t border-green-900/60 max-w-[68ch]">
                  {registry.metadata.monkeyMooseNotice.split("ANY").map((part, i, arr) => (
                    <React.Fragment key={i}>
                      {part}
                      {i < arr.length - 1 && <span className="text-white font-semibold">ANY</span>}
                    </React.Fragment>
                  ))}
                </p>
                <p className="text-green-400/90 text-sm max-w-[68ch]">
                  {registry.metadata.viewOptionsNotice}
                </p>
              </div>

              {/* Unboxed flat release metadata line */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tabular-nums pt-3 border-t border-green-900/70">
                <span className="text-red-400 font-semibold">
                  Version {VersionRegistry.current}
                </span>
                <span aria-hidden="true" className="text-green-800">·</span>
                <span className="text-[#FFD700] font-semibold">
                  {currentCstDate}
                </span>
                <span aria-hidden="true" className="text-green-800">·</span>
                <span className="text-[#90EE90] font-semibold">
                  {currentCstTime}
                </span>
              </div>
            </div>
          </section>

          {/* FLAT RESPONSIVE ACTION SECTION */}
          <section
            id="Primary_Button_Section"
            aria-label="Game actions"
            className="border-t border-green-900 pt-6 flex flex-col gap-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                id="Start_Game_Button"
                type="button"
                onClick={handleStart}
                className="cursor-pointer bg-green-500 hover:bg-green-400 text-black font-bold tracking-wide px-8 py-3.5 transition-colors duration-150 text-base sm:text-lg min-h-[48px] w-full sm:w-auto whitespace-nowrap"
              >
                Start Game
              </button>

              <button
                id="Insert_AI_Button"
                type="button"
                onClick={() => {
                  setShowAIModal(true);
                  playProceduralSound("tick");
                }}
                className="cursor-pointer bg-zinc-950 hover:bg-zinc-900 border border-green-600 text-green-200 hover:text-white font-semibold tracking-wide px-6 py-3 transition-colors duration-150 text-sm min-h-[48px] w-full sm:w-auto whitespace-nowrap"
              >
                Insert AI
              </button>

              {isMobilePortraitPhone && (
                <button
                  id="Touchscreen_Commands_Button"
                  type="button"
                  onClick={() => {
                    setShowTouchCommandsModal(true);
                    playProceduralSound("tick");
                  }}
                  className="cursor-pointer bg-emerald-950 hover:bg-emerald-900 border border-emerald-500 text-emerald-200 hover:text-white font-semibold tracking-wide px-5 py-3 transition-colors duration-150 text-sm min-h-[48px] w-full sm:w-auto whitespace-nowrap"
                >
                  Touchscreen Commands
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <button
                id="Learn_Game_Sounds_Button"
                type="button"
                onClick={() => {
                  playProceduralSound("tick");
                  onLearnGameSounds?.();
                }}
                className="cursor-pointer bg-zinc-950 hover:bg-amber-950/70 border border-amber-700/80 text-amber-200 hover:text-white font-semibold px-4 py-2.5 transition-colors duration-150 text-sm min-h-[44px] text-left sm:text-center whitespace-nowrap truncate"
              >
                Learn Game Sounds
              </button>

              <button
                id="Learn_Game_Arenas_Button"
                type="button"
                onClick={() => {
                  playProceduralSound("tick");
                  onLearnGameArenas?.();
                }}
                className="cursor-pointer bg-zinc-950 hover:bg-emerald-950/70 border border-emerald-700/80 text-emerald-200 hover:text-white font-semibold px-4 py-2.5 transition-colors duration-150 text-sm min-h-[44px] text-left sm:text-center whitespace-nowrap truncate"
              >
                Learn Game Arenas
              </button>

              <button
                id="Learn_Game_Villains_Button"
                type="button"
                onClick={() => {
                  playProceduralSound("tick");
                  onLearnGameVillains?.();
                }}
                className="cursor-pointer bg-zinc-950 hover:bg-red-950/70 border border-red-700/80 text-red-200 hover:text-white font-semibold px-4 py-2.5 transition-colors duration-150 text-sm min-h-[44px] text-left sm:text-center whitespace-nowrap truncate"
              >
                Learn Game Villains
              </button>

              <button
                id="Keyboard_Commands_Button"
                type="button"
                onClick={() => {
                  setShowCommandsModal(true);
                  playProceduralSound("tick");
                }}
                className="cursor-pointer bg-zinc-950 hover:bg-zinc-900 border border-green-800 text-green-300 hover:text-white font-semibold px-4 py-2.5 transition-colors duration-150 text-sm min-h-[44px] text-left sm:text-center whitespace-nowrap truncate"
              >
                Keyboard Commands
              </button>
            </div>
          </section>

          {/* FLAT BETA EDITION DOWNLOADS & ARCHIVE REGISTRY */}
          <section
            id="Beta_Download_Registry_Section"
            aria-labelledby="Beta_Download_Registry_Heading"
            className="border-t border-green-900 pt-8"
          >
            <div className="mb-6 max-w-2xl">
              <p className="text-xs font-mono text-green-500 mb-1">
                {registry.archiveRegistry.header}
              </p>
              <h2
                id="Beta_Download_Registry_Heading"
                className="text-xl sm:text-2xl font-bold text-green-200 mb-2 text-balance"
              >
                {registry.archiveRegistry.title}
              </h2>
              <p className="text-sm text-green-400 leading-relaxed">
                {registry.archiveRegistry.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="border-t border-green-800 pt-4 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-green-200 mb-1">
                    {registry.archiveRegistry.readyToPlay.label}
                  </h3>
                  <p className="text-xs font-mono text-amber-300 mb-2 break-all">
                    {registry.archiveRegistry.readyToPlay.fileName}
                  </p>
                  <p className="text-xs text-green-400/90 leading-relaxed">
                    {registry.archiveRegistry.readyToPlay.note}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <a
                    id="Download_Ready_To_Play_Bundle_Link"
                    href={resolveArchiveHref(
                      registry.archiveRegistry.readyToPlay.url,
                      registry.archiveRegistry.readyToPlay.fileName
                    )}
                    download={registry.archiveRegistry.readyToPlay.fileName}
                    aria-busy={downloadingArchive === "readyToPlay"}
                    onClick={(e) =>
                      handleArchiveDownload(
                        e,
                        "readyToPlay",
                        registry.archiveRegistry.readyToPlay.url,
                        registry.archiveRegistry.readyToPlay.fileName
                      )
                    }
                    className="cursor-pointer bg-green-600 hover:bg-green-500 text-black font-bold px-4 py-2.5 text-xs text-center transition-colors min-h-[44px] flex items-center justify-center whitespace-nowrap"
                  >
                    {downloadingArchive === "readyToPlay"
                      ? "Preparing ZIP..."
                      : "Download Ready-To-Play Bundle"}
                  </a>
                  {downloadStatus?.key === "readyToPlay" && (
                    <p
                      role="status"
                      aria-live="polite"
                      className={`text-xs font-mono ${downloadStatus.isError ? "text-red-400" : "text-green-300"}`}
                    >
                      {downloadStatus.text}
                    </p>
                  )}
                </div>
              </div>

              <div className="border-t border-emerald-800 pt-4 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-emerald-200 mb-1">
                    {registry.archiveRegistry.adFreeSource.label}
                  </h3>
                  <p className="text-xs font-mono text-amber-300 mb-2 break-all">
                    {registry.archiveRegistry.adFreeSource.fileName}
                  </p>
                  <p className="text-xs text-green-400/90 leading-relaxed">
                    {registry.archiveRegistry.adFreeSource.note}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <a
                    id="Download_Ad_Free_Source_Link"
                    href={resolveArchiveHref(
                      registry.archiveRegistry.adFreeSource.url,
                      registry.archiveRegistry.adFreeSource.fileName
                    )}
                    download={registry.archiveRegistry.adFreeSource.fileName}
                    aria-busy={downloadingArchive === "adFreeSource"}
                    onClick={(e) =>
                      handleArchiveDownload(
                        e,
                        "adFreeSource",
                        registry.archiveRegistry.adFreeSource.url,
                        registry.archiveRegistry.adFreeSource.fileName
                      )
                    }
                    className="cursor-pointer bg-zinc-950 hover:bg-emerald-950 border border-emerald-600 text-emerald-200 hover:text-white font-bold px-4 py-2.5 text-xs text-center transition-colors min-h-[44px] flex items-center justify-center whitespace-nowrap"
                  >
                    {downloadingArchive === "adFreeSource"
                      ? "Preparing ZIP..."
                      : "Download Ad-Free Source ZIP"}
                  </a>
                  {downloadStatus?.key === "adFreeSource" && (
                    <p
                      role="status"
                      aria-live="polite"
                      className={`text-xs font-mono ${downloadStatus.isError ? "text-red-400" : "text-emerald-300"}`}
                    >
                      {downloadStatus.text}
                    </p>
                  )}
                </div>
              </div>

              <div className="border-t border-zinc-700 pt-4 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-zinc-200 mb-1">
                    {registry.archiveRegistry.githubRepo.label}
                  </h3>
                  <p className="text-xs font-mono text-green-400 mb-2 break-all">
                    FairiesDreamsFantasy/Opossum-Ride-Adventure_Beta-Edition
                  </p>
                  <p className="text-xs text-green-400/90 leading-relaxed">
                    {registry.archiveRegistry.githubRepo.note}
                  </p>
                </div>
                <a
                  id="Beta_GitHub_Repo_Link"
                  href={registry.archiveRegistry.githubRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playProceduralSound("tick")}
                  className="cursor-pointer bg-zinc-950 hover:bg-zinc-900 border border-green-700 text-green-200 hover:text-white font-bold px-4 py-2.5 text-xs text-center transition-colors min-h-[44px] flex items-center justify-center whitespace-nowrap"
                >
                  Open Beta Repo on GitHub
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Keyboard Commands Modal */}
        {showCommandsModal && (
          <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50">
            <div className="bg-zinc-950 border border-green-700 max-w-3xl w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-6 font-mono text-green-300">
              <h2 className="text-lg sm:text-xl font-bold text-center border-b border-green-900 pb-3 mb-5 text-green-100">
                Keyboard Controller Commands
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-left">
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-green-300 border-b border-green-900/70 pb-1.5">
                    Cedella Layout (Default)
                  </h3>
                  <ul className="space-y-2 text-green-300">
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">▲ ArrowUp</kbd> Hold to Move Forward, release to stop</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">▼ ArrowDown</kbd> Move Backward/Reverse</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">◀ / ▶</kbd> Arrow Left/Right to Strafe Lanes</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">Space</kbd> Execute Parabolic Gravity Jump</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">S</kbd> Trigger authentic Opossum Vocal Chatter</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">R</kbd> Speak current location and ridden status</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">o / Shift+O</kbd> Scan nearest + far horizon; press Shift+O to toggle opponents</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">1</kbd> Toggle visual chatter popup alert window</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">Shift+7</kbd> Pause/Resume (&amp; character)</li>
                  </ul>
                </div>

                <div className="space-y-3 md:border-l md:border-green-900/70 md:pl-6">
                  <h3 className="text-sm font-bold text-green-300 border-b border-green-900/70 pb-1.5">
                    Arden Denis Layout
                  </h3>
                  <ul className="space-y-2 text-green-300">
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">W</kbd> Hold W to Move Forward, release to stop</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">S</kbd> Press S to Move Reverse/Backward</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">A / D</kbd> Strafe Left / Right Lanes</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">Space</kbd> Execute Parabolic Gravity Jump</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">L</kbd> Trigger authentic Opossum Vocal Chatter</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">o / Shift+O</kbd> Scan nearest + far horizon; press Shift+O to toggle opponents</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">R</kbd> Speak current location and ridden status</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">T</kbd> Toggle View (POV Perspective / Rider 3D)</li>
                    <li><kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">1</kbd> Toggle visual chatter popup alert window</li>
                  </ul>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-green-900/60 text-center text-xs text-green-400">
                <kbd className="bg-zinc-900 px-1.5 py-0.5 border border-green-800 mr-1.5 text-white font-bold font-mono">Ctrl</kbd> Press any time to immediately stop screen-reader speech of this game.
              </div>

              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setShowCommandsModal(false);
                    playProceduralSound("tick");
                  }}
                  className="cursor-pointer bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-2.5 min-h-[44px] transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        )}

        {/* External AI Modal */}
        {showAIModal && (
          <ExternalAIModal onClose={() => setShowAIModal(false)} />
        )}

        {/* Touchscreen Commands Modal */}
        {showTouchCommandsModal && (
          <TouchscreenCommandsModal onClose={() => setShowTouchCommandsModal(false)} />
        )}

        {/* FOOTER */}
        <footer
          className={`mt-10 pt-6 border-t border-green-900 flex flex-col md:flex-row items-center md:items-end gap-4 text-center md:text-left ${
            isOfflineAdFreeZipBuild ? "md:justify-end" : "justify-between"
          }`}
        >
          {!isOfflineAdFreeZipBuild && (
            <div>
              <h2 className="text-xs font-bold tracking-wide text-green-300 mb-2">Useful Links</h2>
              <ul id="Footer_Links" className="flex flex-wrap gap-x-5 gap-y-2 justify-center md:justify-start">
                {registry.footer.usefulLinks.map((link, idx) => (
                  <li key={idx} className="list-none">
                    <a href={link.url} className="text-xs text-green-500 hover:text-white underline-offset-4 hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="text-xs text-green-700 font-mono text-center md:text-right">
            <p>{registry.footer.copyright}</p>
            <p>{registry.footer.craftsmanship}</p>
          </div>
        </footer>
      </div>
    </div>
  );
};
