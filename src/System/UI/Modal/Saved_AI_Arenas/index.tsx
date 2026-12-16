/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from "react";
import { RefreshCw, Trash2, Play, Cloud, HardDrive, Cpu, X } from "lucide-react";
import { playProceduralSound } from "../../../Sound/TTS";
import {
  SmartArenas,
  SmartArenaRamDisk,
  GeminiLocalArenaStore,
  GeminiGcp,
  GeminiCloudStorageClient
} from "../../../AI/External/Gemini";
import type { SmartArenaConfig, StoredArenaSummary } from "../../../AI/External/Gemini/Smart_Arenas/Types";

export interface SavedAIArenasModalProps {
  onClose: () => void;
  onLoadArena?: (arena: SmartArenaConfig) => void;
  speakWords?: (text: string) => void;
}

export const SavedAIArenasModal: React.FC<SavedAIArenasModalProps> = ({
  onClose,
  onLoadArena,
  speakWords
}) => {
  const [arenas, setArenas] = useState<StoredArenaSummary[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingTargetKey, setLoadingTargetKey] = useState<string | null>(null);
  const [cloudMessage, setCloudMessage] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [ramDiag, setRamDiag] = useState(() => SmartArenaRamDisk.getDiagnostics());

  const gcsConfig = GeminiGcp.getStorageConfig();

  const refreshList = useCallback(async () => {
    setLoading(true);
    setRamDiag(SmartArenaRamDisk.getDiagnostics());
    try {
      const res = await SmartArenas.listAllAvailableArenas(true);
      setArenas(res.arenas);
      setCloudMessage(res.cloudSyncMessage);
    } catch (err: any) {
      setStatusNotice(err?.message || "Failed refreshing saved arenas.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshList();
  }, [refreshList]);

  const handleLoad = async (item: StoredArenaSummary) => {
    const key = `${item.source}:${item.predictableName}`;
    setLoadingTargetKey(key);
    setStatusNotice(null);
    playProceduralSound("tick");

    try {
      const loaded = await SmartArenas.loadStoredArenaBySummary(item);
      setRamDiag(SmartArenaRamDisk.getDiagnostics());

      if (!loaded) {
        setStatusNotice(`Could not load ${item.predictableName} from ${item.source}.`);
        setLoadingTargetKey(null);
        return;
      }

      if (speakWords) {
        speakWords(`Loaded arena ${loaded.predictableName || loaded.name}`);
      }

      if (onLoadArena) {
        onLoadArena(loaded);
        onClose();
      } else {
        setStatusNotice(`Loaded ${loaded.predictableName || loaded.name} into Volatile RAM Disk.`);
      }
    } catch (err: any) {
      setStatusNotice(err?.message || `Error loading ${item.predictableName}`);
    } finally {
      setLoadingTargetKey(null);
    }
  };

  const handleRemoveLocal = (arenaId: number, predictableName: string) => {
    playProceduralSound("tick");
    GeminiLocalArenaStore.removeArena(arenaId);
    setStatusNotice(`Removed ${predictableName} from Local Storage.`);
    void refreshList();
  };

  const handleSaveRamToGcs = async (item: StoredArenaSummary) => {
    const key = `sync:${item.source}:${item.predictableName}`;
    setLoadingTargetKey(key);
    playProceduralSound("tick");
    try {
      const loaded = await SmartArenas.loadStoredArenaBySummary(item);
      if (!loaded) {
        setStatusNotice(`Arena ${item.predictableName} could not be read for GCS upload.`);
        return;
      }
      const res = await GeminiCloudStorageClient.saveArena(loaded);
      setStatusNotice(res.sync.message);
      await refreshList();
    } catch (err: any) {
      setStatusNotice(err?.message || "GCS upload failed.");
    } finally {
      setLoadingTargetKey(null);
    }
  };

  const handlePurgeRamDisk = () => {
    playProceduralSound("tick");
    SmartArenaRamDisk.purgeAll();
    setRamDiag(SmartArenaRamDisk.getDiagnostics());
    setStatusNotice("Volatile RAM Disk purged cleanly.");
    void refreshList();
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  const getSourceMeta = (source: StoredArenaSummary["source"]) => {
    if (source === "gcs_bucket") {
      return { label: "GCS Bucket", icon: <Cloud size={12} className="text-sky-400" />, badge: "bg-sky-950 text-sky-300 border-sky-700" };
    }
    if (source === "local_storage") {
      return { label: "Local Storage", icon: <HardDrive size={12} className="text-amber-400" />, badge: "bg-amber-950 text-amber-300 border-amber-700" };
    }
    return { label: "RAM Disk", icon: <Cpu size={12} className="text-emerald-400" />, badge: "bg-emerald-950 text-emerald-300 border-emerald-700" };
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved_arenas_modal_title"
      className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto"
    >
      <div className="bg-zinc-950 border-2 border-green-700 max-w-3xl w-full rounded-lg p-6 font-mono text-green-300 shadow-[0_0_40px_rgba(34,197,94,0.3)] my-8 max-h-[90vh] flex flex-col gap-4">
        <header className="border-b border-green-800 pb-3 flex items-center justify-between gap-3">
          <div>
            <h2 id="saved_arenas_modal_title" className="text-xl font-bold uppercase tracking-widest text-green-100">
              Saved &amp; Generated AI Arenas
            </h2>
            <p className="text-[11px] text-green-500 mt-1">
              Predictable Arena Directory across Low-RAM Volatile RAM Disk, Shared GCS Bucket, and Local Storage
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playProceduralSound("tick");
              onClose();
            }}
            aria-label="Close Saved Arenas Modal"
            className="p-2 rounded bg-zinc-900 hover:bg-zinc-800 border border-green-900 text-green-400 min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X size={16} />
          </button>
        </header>

        {/* RAM Disk & GCS Telemetry Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
          <div className="bg-black/60 border border-green-900/70 rounded p-3 flex items-center justify-between gap-2">
            <div>
              <div className="text-green-400 font-bold uppercase">Volatile RAM Disk</div>
              <div className="text-green-600 text-[10px]">
                {formatBytes(ramDiag.usedBytes)} / {formatBytes(ramDiag.maxBytes)} ({ramDiag.slotsUsed}/{ramDiag.maxSlots} slots · {ramDiag.evictions} evictions)
              </div>
            </div>
            <button
              type="button"
              onClick={handlePurgeRamDisk}
              className="px-2.5 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-green-800 text-green-300 text-[10px] font-bold uppercase min-h-[36px]"
            >
              Purge RAM
            </button>
          </div>

          <div className="bg-black/60 border border-green-900/70 rounded p-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-green-400 font-bold uppercase">
                GCS Bucket ({gcsConfig.enabled ? "ON" : "OFF"})
              </div>
              <div className="text-green-600 text-[10px] truncate">
                gs://{gcsConfig.bucketName}/{gcsConfig.objectPrefix}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                playProceduralSound("tick");
                void refreshList();
              }}
              disabled={loading}
              className="px-2.5 py-1.5 rounded bg-green-950 hover:bg-green-900 border border-green-600 text-green-200 text-[10px] font-bold uppercase flex items-center gap-1.5 min-h-[36px] shrink-0"
            >
              <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {cloudMessage && (
          <div className="text-[10px] bg-black/50 border border-green-900/60 rounded px-3 py-2 text-green-400">
            GCS Status: {cloudMessage}
          </div>
        )}

        {statusNotice && (
          <div role="status" aria-live="polite" className="text-xs bg-emerald-950/60 border border-emerald-700 rounded px-3 py-2 text-emerald-200">
            {statusNotice}
          </div>
        )}

        {/* Saved Arenas List */}
        <div className="overflow-y-auto space-y-2.5 pr-1 max-h-[45vh]">
          {loading ? (
            <div className="text-center py-8 text-xs text-green-500 uppercase tracking-wider">
              Scanning Volatile RAM Disk, Local Storage &amp; GCS Collection...
            </div>
          ) : arenas.length === 0 ? (
            <div className="text-center py-8 bg-black/40 border border-green-950 rounded p-4 text-xs text-green-500">
              No saved or generated AI arenas found yet. Generate an AI arena in World 1 to populate this directory.
            </div>
          ) : (
            arenas.map((item) => {
              const meta = getSourceMeta(item.source);
              const itemKey = `${item.source}:${item.predictableName}`;
              const isLoadingItem = loadingTargetKey === itemKey;
              return (
                <div
                  key={itemKey}
                  className="bg-black/60 border border-green-900/70 hover:border-green-600/80 rounded p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-extrabold text-green-100 font-mono">
                        {item.predictableName}
                      </span>
                      <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded border font-bold ${meta.badge}`}>
                        {meta.icon}
                        <span>{meta.label}</span>
                      </span>
                    </div>
                    <div className="text-xs text-green-300 font-semibold truncate">
                      {item.name} · <span className="text-green-500 font-normal">{item.theme}</span>
                    </div>
                    <div className="text-[10px] text-green-600">
                      Arena #{item.arenaId} · {item.levelCount} Levels · {formatBytes(item.bytes)} · {new Date(item.createdAt).toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.source !== "gcs_bucket" && gcsConfig.enabled && (
                      <button
                        type="button"
                        onClick={() => void handleSaveRamToGcs(item)}
                        disabled={loadingTargetKey !== null}
                        title="Upload this arena to the configured GCS Bucket"
                        className="px-2.5 py-2 rounded bg-sky-950/70 hover:bg-sky-900 border border-sky-700 text-sky-200 text-[10px] font-bold uppercase flex items-center gap-1 min-h-[40px]"
                      >
                        <Cloud size={12} />
                        <span>Push GCS</span>
                      </button>
                    )}

                    {item.source === "local_storage" && (
                      <button
                        type="button"
                        onClick={() => handleRemoveLocal(item.arenaId, item.predictableName)}
                        aria-label={`Delete ${item.predictableName} from Local Storage`}
                        className="px-2.5 py-2 rounded bg-red-950/60 hover:bg-red-900 border border-red-800 text-red-200 text-[10px] font-bold uppercase flex items-center gap-1 min-h-[40px]"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => void handleLoad(item)}
                      disabled={loadingTargetKey !== null}
                      className="px-4 py-2 rounded bg-green-600 hover:bg-green-500 text-black text-xs font-extrabold uppercase flex items-center gap-1.5 min-h-[40px]"
                    >
                      <Play size={12} />
                      <span>{isLoadingItem ? "Loading..." : "Load Arena"}</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <footer className="border-t border-green-900 pt-3 flex justify-end">
          <button
            type="button"
            onClick={() => {
              playProceduralSound("tick");
              onClose();
            }}
            className="px-6 py-2.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-green-800 text-green-300 text-xs font-bold uppercase min-h-[44px]"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
};

export default SavedAIArenasModal;
