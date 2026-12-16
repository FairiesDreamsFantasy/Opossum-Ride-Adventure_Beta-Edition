/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from "./General";

import React, { useState, useEffect } from "react";
import { playProceduralSound } from "../../Sound/TTS";
import { 
  GeminiSystem, 
  GeminiConfig, 
  AIVisualsMode, 
  AITier, 
  AIStrength,
  DEFAULT_GEMINI_MODEL,
  GEMINI_DEFAULT_VALUES,
  createDefaultGeminiConfig,
  STRENGTH_POLICIES,
  SystemInstructionFormat, 
  AVAILABLE_GEMINI_MODELS,
  TTSVoice,
  normalizeGeminiApiKey,
  inspectApiKeyShape,
  GeminiGcp,
  GeminiLocalArenaStore,
  SmartArenaRamDisk,
  GeminiShoppingModal,
  GeminiPlayBooksModal,
  GeminiYouTubeModal
} from "./Gemini";
import type { GcsStorageClass } from "./Gemini/GCP/Types";

export interface ExternalAIModalProps {
  onClose: () => void;
}

export const ExternalAIModal: React.FC<ExternalAIModalProps> = ({ onClose }) => {
  const [apiKey, setApiKey] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [strength, setStrength] = useState<"Light" | "Medium" | "Heavy">(GEMINI_DEFAULT_VALUES.strength);
  const [showShoppingModal, setShowShoppingModal] = useState(false);
  const [showBooksModal, setShowBooksModal] = useState(false);
  const [showYouTubeModal, setShowYouTubeModal] = useState(false);
  const [cloudTTS, setCloudTTS] = useState(GEMINI_DEFAULT_VALUES.cloudTTS);
  const [ttsVoice, setTtsVoice] = useState<TTSVoice>(GEMINI_DEFAULT_VALUES.ttsVoice);
  const [smartVisuals, setSmartVisuals] = useState(GEMINI_DEFAULT_VALUES.smartVisuals);
  const [smartMP3, setSmartMP3] = useState(GEMINI_DEFAULT_VALUES.smartMP3);
  const [visualsMode, setVisualsMode] = useState<AIVisualsMode>(GEMINI_DEFAULT_VALUES.visualsMode);
  const [isTesting, setIsTesting] = useState(false);
  const [status, setStatus] = useState<"Idle" | "Connected" | "Error">("Idle");
  const [isConfigured, setIsConfigured] = useState(false);
  const [selectedTier, setSelectedTier] = useState<AITier>(GEMINI_DEFAULT_VALUES.tier);
  const [notice, setNotice] = useState<{ type: "success" | "error" | "info"; text: string } | null>(null);

  // Fetch toggles
  const [fetchBuildingBlocks, setFetchBuildingBlocks] = useState(GEMINI_DEFAULT_VALUES.fetchBuildingBlocksEnabled);
  const [fetchItems, setFetchItems] = useState(GEMINI_DEFAULT_VALUES.fetchItemsEnabled);
  const [fetchSound, setFetchSound] = useState(GEMINI_DEFAULT_VALUES.fetchSoundEnabled);
  const [fetchVisuals, setFetchVisuals] = useState(GEMINI_DEFAULT_VALUES.fetchVisualsEnabled);
  const [fetchLocalArenas, setFetchLocalArenas] = useState(GEMINI_DEFAULT_VALUES.fetchLocalArenasEnabled);

  // System instructions & format
  const [systemInstructions, setSystemInstructions] = useState(GEMINI_DEFAULT_VALUES.systemInstructions);
  const [instructionsFormat, setInstructionsFormat] = useState<SystemInstructionFormat>(GEMINI_DEFAULT_VALUES.instructionsFormat);
  const [isInstructionsExpanded, setIsInstructionsExpanded] = useState(false);

  // Model selection
  const [selectedModel, setSelectedModel] = useState(DEFAULT_GEMINI_MODEL);

  // Generation switches
  const [generateLevelsOnDemand, setGenerateLevelsOnDemand] = useState(GEMINI_DEFAULT_VALUES.generateLevelsOnDemand);
  const [aiGeneratedOpossums, setAiGeneratedOpossums] = useState(GEMINI_DEFAULT_VALUES.aiGeneratedOpossums);
  const [googleAiLearnFromGenerations, setGoogleAiLearnFromGenerations] = useState(GEMINI_DEFAULT_VALUES.googleAiLearnFromGenerations);
  const [preserveArenasLocalStorage, setPreserveArenasLocalStorage] = useState(GEMINI_DEFAULT_VALUES.preserveArenasLocalStorage);
  const [gcsPreserveArenas, setGcsPreserveArenas] = useState(GEMINI_DEFAULT_VALUES.gcsPreserveArenas);
  const [gcpProjectId, setGcpProjectId] = useState(GEMINI_DEFAULT_VALUES.gcpProjectId);
  const [gcpBucketName, setGcpBucketName] = useState(GEMINI_DEFAULT_VALUES.gcpBucketName);
  const [gcpLocation, setGcpLocation] = useState(GEMINI_DEFAULT_VALUES.gcpLocation);
  const [gcpStorageClass, setGcpStorageClass] = useState<GcsStorageClass>(GEMINI_DEFAULT_VALUES.gcpStorageClass);
  const [gcpObjectPrefix, setGcpObjectPrefix] = useState(GEMINI_DEFAULT_VALUES.gcpObjectPrefix);
  const [gcpAccessToken, setGcpAccessToken] = useState("");
  const [gcpSignedEndpointUrl, setGcpSignedEndpointUrl] = useState("");
  const [liveEnabled, setLiveEnabled] = useState(GEMINI_DEFAULT_VALUES.liveEnabled);
  const [youtubeEnabled, setYoutubeEnabled] = useState(GEMINI_DEFAULT_VALUES.youtubeEnabled);

  // Check if gameplay is currently active
  const [isGameActive, setIsGameActive] = useState(false);

  // Load existing config if available
  useEffect(() => {
    // Check if the gameplay canvas or gameplay element is active
    const gameplayEl = document.getElementById("Game_Canvas_Container");
    setIsGameActive(!!gameplayEl);

    const gcpCfg = GeminiGcp.getStorageConfig();
    const gcpCreds = GeminiGcp.getVolatileCredentials();
    setGcsPreserveArenas(gcpCfg.enabled);
    setGcpProjectId(gcpCfg.projectId);
    setGcpBucketName(gcpCfg.bucketName);
    setGcpLocation(gcpCfg.location);
    setGcpStorageClass(gcpCfg.storageClass);
    setGcpObjectPrefix(gcpCfg.objectPrefix);
    setGcpAccessToken(gcpCreds.accessToken);
    setGcpSignedEndpointUrl(gcpCreds.signedEndpointUrl);

    const existing = GeminiSystem.getConfig();
    if (existing) {
      setApiKey(existing.apiKey || "");
      setStrength(existing.strength || GEMINI_DEFAULT_VALUES.strength);
      setCloudTTS(existing.cloudTTS ?? GEMINI_DEFAULT_VALUES.cloudTTS);
      setTtsVoice(existing.ttsVoice || GEMINI_DEFAULT_VALUES.ttsVoice);
      setSmartVisuals(existing.smartVisuals ?? GEMINI_DEFAULT_VALUES.smartVisuals);
      setSmartMP3(existing.smartMP3 ?? GEMINI_DEFAULT_VALUES.smartMP3);
      if (existing.visualsMode) setVisualsMode(existing.visualsMode);
      if (existing.tier) setSelectedTier(existing.tier);
      if (existing.fetchBuildingBlocksEnabled !== undefined) setFetchBuildingBlocks(existing.fetchBuildingBlocksEnabled);
      if (existing.fetchItemsEnabled !== undefined) setFetchItems(existing.fetchItemsEnabled);
      if (existing.fetchSoundEnabled !== undefined) setFetchSound(existing.fetchSoundEnabled);
      if (existing.fetchVisualsEnabled !== undefined) setFetchVisuals(existing.fetchVisualsEnabled);
      if (existing.fetchLocalArenasEnabled !== undefined) setFetchLocalArenas(existing.fetchLocalArenasEnabled);
      if (existing.systemInstructions) setSystemInstructions(existing.systemInstructions);
      if (existing.instructionsFormat) setInstructionsFormat(existing.instructionsFormat);
      if (existing.selectedModel) setSelectedModel(existing.selectedModel);
      if (existing.generateLevelsOnDemand !== undefined) setGenerateLevelsOnDemand(existing.generateLevelsOnDemand);
      if (existing.aiGeneratedOpossums !== undefined) setAiGeneratedOpossums(existing.aiGeneratedOpossums);
      setGoogleAiLearnFromGenerations(existing.googleAiLearnFromGenerations ?? GEMINI_DEFAULT_VALUES.googleAiLearnFromGenerations);
      setPreserveArenasLocalStorage(existing.preserveArenasLocalStorage ?? GEMINI_DEFAULT_VALUES.preserveArenasLocalStorage);
      setGcsPreserveArenas(existing.gcsPreserveArenas ?? gcpCfg.enabled);
      if (existing.gcpProjectId !== undefined) setGcpProjectId(existing.gcpProjectId);
      if (existing.gcpBucketName) setGcpBucketName(existing.gcpBucketName);
      if (existing.gcpLocation) setGcpLocation(existing.gcpLocation);
      if (existing.gcpStorageClass) setGcpStorageClass(existing.gcpStorageClass);
      if (existing.gcpObjectPrefix) setGcpObjectPrefix(existing.gcpObjectPrefix);
      if (existing.liveEnabled !== undefined) setLiveEnabled(existing.liveEnabled);
      if (existing.youtubeEnabled !== undefined) setYoutubeEnabled(existing.youtubeEnabled);

      if (existing.apiKey) {
        setStatus("Connected");
        setIsConfigured(true);
      }
    }
  }, []);

  // Listen to quota/usage & drift containment updates for real-time precise stats
  const [, setQuotaTrigger] = useState(0);
  useEffect(() => {
    return GeminiSystem.subscribe(() => {
      const liveStrength = GeminiSystem.getRateLimiterStatus().strength;
      setStrength(liveStrength);
      setQuotaTrigger(prev => prev + 1);
    });
  }, []);

  const hasApiKey = apiKey.trim().length > 0;
  const isPaid = selectedTier === "Paid";

  // Switches appear automatically once an API key is set/connected or tested
  const showAdjustableSwitches = (status === "Connected" || isConfigured) && hasApiKey;

  const keyShape = inspectApiKeyShape(apiKey);

  const handleSet = async () => {
    const cleanKey = normalizeGeminiApiKey(apiKey);
    if (cleanKey !== apiKey) {
      setApiKey(cleanKey);
    }
    if (!cleanKey) {
      setNotice({ type: "error", text: "Please enter a Gemini API key before establishing connection." });
      return;
    }
    setNotice(null);
    playProceduralSound("tick");
    const config: GeminiConfig = {
      apiKey: cleanKey,
      strength,
      cloudTTS,
      ttsVoice,
      smartVisuals,
      smartMP3: isPaid ? smartMP3 : false,
      visualsMode,
      tier: selectedTier,
      fetchBuildingBlocksEnabled: fetchBuildingBlocks,
      fetchItemsEnabled: fetchItems,
      fetchSoundEnabled: fetchSound,
      fetchVisualsEnabled: fetchVisuals,
      fetchLocalArenasEnabled: fetchLocalArenas,
      systemInstructions,
      instructionsFormat,
      selectedModel,
      generateLevelsOnDemand,
      aiGeneratedOpossums,
      googleAiLearnFromGenerations,
      preserveArenasLocalStorage,
      gcsPreserveArenas,
      gcpProjectId,
      gcpBucketName,
      gcpLocation,
      gcpStorageClass,
      gcpObjectPrefix,
      liveEnabled
    };

    GeminiGcp.setVolatileCredentials({
      accessToken: gcpAccessToken,
      signedEndpointUrl: gcpSignedEndpointUrl
    });

    const success = await GeminiSystem.initialize(config);
    if (success) {
      setStatus("Connected");
      setIsConfigured(true);
      playProceduralSound("tick");
      // Modal closes when changes are saved/set
      onClose();
    } else {
      setStatus("Error");
      setNotice({ type: "error", text: "AI Configuration Error: Please verify your API key and parameters." });
    }
  };

  const handleClear = () => {
    const defaults = createDefaultGeminiConfig();
    setApiKey(defaults.apiKey);
    setStrength(defaults.strength);
    setStatus("Idle");
    setIsConfigured(false);
    setSelectedTier(defaults.tier || "Free");
    setCloudTTS(defaults.cloudTTS);
    setTtsVoice(defaults.ttsVoice);
    setSmartVisuals(defaults.smartVisuals);
    setSmartMP3(defaults.smartMP3);
    setVisualsMode(defaults.visualsMode || "Simulated 3-D (recommended)");
    setFetchBuildingBlocks(defaults.fetchBuildingBlocksEnabled ?? true);
    setFetchItems(defaults.fetchItemsEnabled ?? true);
    setFetchSound(defaults.fetchSoundEnabled ?? true);
    setFetchVisuals(defaults.fetchVisualsEnabled ?? true);
    setFetchLocalArenas(defaults.fetchLocalArenasEnabled ?? true);
    setSystemInstructions(defaults.systemInstructions || "");
    setInstructionsFormat(defaults.instructionsFormat || "markdown");
    setSelectedModel(defaults.selectedModel || DEFAULT_GEMINI_MODEL);
    setGenerateLevelsOnDemand(defaults.generateLevelsOnDemand ?? true);
    setAiGeneratedOpossums(defaults.aiGeneratedOpossums ?? true);
    setGoogleAiLearnFromGenerations(defaults.googleAiLearnFromGenerations ?? true);
    setPreserveArenasLocalStorage(defaults.preserveArenasLocalStorage ?? false);
    setGcsPreserveArenas(defaults.gcsPreserveArenas ?? true);
    setGcpProjectId(defaults.gcpProjectId || "");
    setGcpBucketName(defaults.gcpBucketName || "opossum-ride-adventure-world-states");
    setGcpLocation(defaults.gcpLocation || "us-central1");
    setGcpStorageClass(defaults.gcpStorageClass || "STANDARD");
    setGcpObjectPrefix(defaults.gcpObjectPrefix || "arenas/");
    setGcpAccessToken("");
    setGcpSignedEndpointUrl("");
    setLiveEnabled(defaults.liveEnabled ?? false);
    setYoutubeEnabled(defaults.youtubeEnabled ?? false);
    GeminiGcp.resetAll();
    SmartArenaRamDisk.purgeAll();
    setNotice({ type: "info", text: "AI configuration & volatile RAM disk cleared cleanly. Sanctuary returned to local offline mode." });

    GeminiSystem.initialize(defaults);
    playProceduralSound("tick");
  };

  const handleTest = async () => {
    const cleanKey = normalizeGeminiApiKey(apiKey);
    if (cleanKey !== apiKey) {
      setApiKey(cleanKey);
    }
    if (!cleanKey) {
      setNotice({ type: "error", text: "No API key entered for connection testing." });
      return;
    }

    setIsTesting(true);
    setNotice({ type: "info", text: `Verifying genuine Gemini API connectivity (${keyShape.maskedPreview})...` });
    playProceduralSound("chatter");

    GeminiGcp.setVolatileCredentials({
      accessToken: gcpAccessToken,
      signedEndpointUrl: gcpSignedEndpointUrl
    });

    const initSuccess = await GeminiSystem.initialize({ 
      apiKey: cleanKey, 
      strength, 
      cloudTTS, 
      ttsVoice,
      smartVisuals, 
      smartMP3: isPaid ? smartMP3 : false, 
      visualsMode, 
      tier: selectedTier,
      fetchBuildingBlocksEnabled: fetchBuildingBlocks,
      fetchItemsEnabled: fetchItems,
      fetchSoundEnabled: fetchSound,
      fetchVisualsEnabled: fetchVisuals,
      fetchLocalArenasEnabled: fetchLocalArenas,
      systemInstructions,
      instructionsFormat,
      selectedModel,
      generateLevelsOnDemand,
      aiGeneratedOpossums,
      googleAiLearnFromGenerations,
      preserveArenasLocalStorage,
      gcsPreserveArenas,
      gcpProjectId,
      gcpBucketName,
      gcpLocation,
      gcpStorageClass,
      gcpObjectPrefix
    });

    if (!initSuccess) {
      setIsTesting(false);
      setStatus("Error");
      setIsConfigured(false);
      setNotice({ type: "error", text: "Initialization failed. Check API key format and scientific parameters." });
      return;
    }

    const verification = await GeminiSystem.verifyConnection();
    setIsTesting(false);

    if (verification.ok) {
      setStatus("Connected");
      setIsConfigured(true);
      playProceduralSound("tick");
      setNotice({
        type: "success",
        text: `Verified live connection (${verification.modelUsed}, ${verification.latencyMs}ms). Adjustable switches unlocked.`
      });
    } else {
      setStatus("Error");
      setIsConfigured(false);
      setNotice({
        type: "error",
        text: `Connection Test Failed (HTTP ${verification.statusCode}): ${verification.error}`
      });
    }
  };

  const stats = GeminiSystem.getDetailedStats();
  const rateLimiterStatus = GeminiSystem.getRateLimiterStatus();

  const allVisualModes: { mode: AIVisualsMode; isHighPower?: boolean }[] = [
    { mode: "Pixelations Only" },
    { mode: "2-D Only" },
    { mode: "Simulated 3-D (recommended)" },
    { mode: "Split 3-D" },
    { mode: "3-D (mathematical)" },
    { mode: "3-D+" },
    { mode: "High Power 3-D", isHighPower: true },
    { mode: "Very High Power 3-D", isHighPower: true },
    { mode: "Ultra-High Power 3-D", isHighPower: true }
  ];

  const visibleVisualModes = allVisualModes.filter(m => !m.isHighPower || isPaid);

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai_modal_title"
      className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto"
    >
      <div className="bg-zinc-950 border-2 border-green-700 max-w-3xl w-full rounded-lg p-6 font-mono text-green-300 shadow-[0_0_40px_rgba(34,197,94,0.3)] my-8 max-h-[90vh] overflow-y-auto">
        <header className="border-b border-green-800 pb-3 mb-4 flex items-center justify-between">
          <div>
            <h1 id="ai_modal_title" className="text-2xl font-bold uppercase tracking-widest text-green-100">
              {isConfigured ? "Edit/Check AI" : "Insert AI"}
            </h1>
            <p className="text-[11px] text-green-500 mt-1 uppercase">External AI Provider Interface &amp; Context Pipeline</p>
          </div>
          <div className="text-right">
            <span className={`text-xs px-2.5 py-1 rounded font-bold uppercase border ${isPaid ? 'bg-amber-950 text-amber-300 border-amber-600' : 'bg-zinc-900 text-green-400 border-green-800'}`}>
              Selected: {selectedTier} Tier
            </span>
          </div>
        </header>

        <section className="space-y-4 text-sm leading-relaxed mb-6">
          <p>
            Use this interface to insert or edit AI from your provider. Entering an API key enables on-demand level generation, unpredictable opponent reactions, module context fetching, and simulated 3-D rendering modes.
          </p>

          {/* API KEY INPUT */}
          <div className="space-y-3 bg-black/40 p-4 rounded border border-green-900">
            <div className="flex flex-col gap-1">
              <label htmlFor="gemini_key" className="text-[10px] font-bold uppercase text-green-600">Google Gemini API Key:</label>
              <div className="flex items-stretch gap-2">
                <input
                  id="gemini_key"
                  name="gemini-external-api-key"
                  type={showApiKey ? "text" : "password"}
                  autoComplete="new-password"
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  data-lpignore="true"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Paste AIza... Gemini API Key..."
                  className="bg-black border border-green-800 rounded px-3 py-2 text-white focus:border-green-400 outline-none w-full font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    setShowApiKey((prev) => !prev);
                    playProceduralSound("tick");
                  }}
                  aria-label={showApiKey ? "Hide Gemini API Key" : "Show Gemini API Key"}
                  className="cursor-pointer bg-zinc-900 hover:bg-zinc-800 text-green-300 border border-green-800 px-3 py-2 rounded text-[11px] font-bold uppercase shrink-0 min-h-[44px]"
                >
                  {showApiKey ? "Hide" : "Show"}
                </button>
              </div>
              {hasApiKey && (
                <div className={`text-[10px] font-mono mt-1 ${keyShape.warning ? "text-amber-300" : "text-emerald-400"}`}>
                  {keyShape.warning
                    ? `Format Check (${keyShape.maskedPreview}): ${keyShape.warning}`
                    : `Detected Key Shape: ${keyShape.maskedPreview} — valid Google AIza prefix`}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-1 pt-2">
              <span className="text-[10px] font-bold uppercase text-green-600 block mb-1">Select API Key Tier:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTier("Free");
                    const activeMeta = AVAILABLE_GEMINI_MODELS.find(m => m.id === selectedModel);
                    if (activeMeta?.tierRequirement === "Paid") {
                      setSelectedModel(DEFAULT_GEMINI_MODEL);
                      GeminiSystem.setModel(DEFAULT_GEMINI_MODEL);
                    }
                    GeminiSystem.setTier("Free");
                    playProceduralSound("tick");
                  }}
                  className={`px-3 py-2 rounded text-xs font-bold uppercase border transition min-h-[44px] ${
                    selectedTier === "Free"
                      ? "bg-green-950 text-green-400 border-green-600"
                      : "bg-black text-zinc-600 border-zinc-900 hover:border-zinc-850"
                  }`}
                >
                  Free Tier (No Smart MP3)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTier("Paid");
                    playProceduralSound("tick");
                  }}
                  className={`px-3 py-2 rounded text-xs font-bold uppercase border transition min-h-[44px] ${
                    selectedTier === "Paid"
                      ? "bg-amber-950/80 text-amber-300 border-amber-600 shadow-[0_0_10px_rgba(245,158,11,0.15)]"
                      : "bg-black text-zinc-600 border-zinc-900 hover:border-zinc-850"
                  }`}
                >
                  Paid Tier (Enables Smart MP3)
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button 
                type="button"
                onClick={handleTest}
                disabled={isTesting}
                className="cursor-pointer bg-green-900 hover:bg-green-800 text-green-100 px-4 py-2 rounded text-xs font-bold uppercase transition min-h-[44px]"
              >
                {isTesting ? "Testing..." : "Test"}
              </button>
              <button 
                type="button"
                onClick={handleClear}
                className="cursor-pointer bg-zinc-900 hover:bg-zinc-800 text-green-400 px-4 py-2 rounded text-xs font-bold uppercase transition border border-green-900 min-h-[44px]"
              >
                Clear
              </button>
              <button 
                type="button"
                onClick={handleSet}
                className="cursor-pointer bg-green-500 hover:bg-green-400 text-black px-6 py-2 rounded text-xs font-bold uppercase transition shadow-lg min-h-[44px]"
              >
                {isConfigured ? "Save Changes" : "Set"}
              </button>
            </div>

            {notice && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-2 p-3 rounded border text-xs font-mono ${
                  notice.type === "error"
                    ? "bg-red-950/70 border-red-600 text-red-200"
                    : notice.type === "success"
                    ? "bg-emerald-950/70 border-emerald-500 text-emerald-200"
                    : "bg-zinc-900 border-green-800 text-green-300"
                }`}
              >
                {notice.text}
              </div>
            )}
          </div>
        </section>

        {/* GEMINI MODEL SELECTION SECTION */}
        <section className="mb-6 bg-black/50 p-4 rounded border border-green-900/80">
          <div className="flex flex-wrap items-center justify-between border-b border-green-800 pb-2 mb-3 gap-2">
            <h2 className="text-sm font-bold uppercase text-green-300">
              Gemini Model Selection
            </h2>
            <span className="text-[10px] font-bold uppercase text-emerald-300 bg-emerald-950/70 border border-emerald-700 px-2 py-0.5 rounded">
              Default Free: {DEFAULT_GEMINI_MODEL}
            </span>
          </div>
          <p className="text-[10px] text-green-500 mb-3">
            Choose the Gemini AI model used for procedural world generation, terminal chatters, and opponent logic. Gemini 4 Hydrogen is now the default Free model:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {AVAILABLE_GEMINI_MODELS.map((model) => {
              const isSelected = selectedModel === model.id;
              const isPaidModel = model.tierRequirement === "Paid";
              const isDefaultModel = model.id === DEFAULT_GEMINI_MODEL;
              const isAvailable = !isPaidModel || isPaid;

              return (
                <button
                  key={model.id}
                  type="button"
                  aria-pressed={isSelected}
                  disabled={!isAvailable}
                  onClick={() => {
                    setSelectedModel(model.id);
                    GeminiSystem.setModel(model.id);
                    playProceduralSound("tick");
                  }}
                  className={`text-left p-2.5 rounded border transition min-h-[44px] flex flex-col justify-between ${
                    isSelected
                      ? "bg-green-900/80 border-green-400 text-white shadow-[0_0_12px_rgba(34,197,94,0.4)]"
                      : isAvailable
                      ? "bg-zinc-900/60 border-green-900/60 text-green-300 hover:border-green-600"
                      : "bg-black/40 border-zinc-900 text-zinc-600 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold">{model.name}</span>
                    <div className="flex items-center gap-1 shrink-0">
                      {isDefaultModel && (
                        <span className="text-[9px] bg-emerald-950 text-emerald-300 border border-emerald-700 px-1.5 py-0.5 rounded font-bold">
                          DEFAULT
                        </span>
                      )}
                      {isSelected && (
                        <span className="text-[9px] bg-green-500 text-black px-1.5 py-0.5 rounded font-extrabold">
                          ACTIVE
                        </span>
                      )}
                      {isPaidModel ? (
                        <span className="text-[9px] text-amber-400 border border-amber-900 px-1.5 py-0.5 rounded font-bold">
                          PAID TIER
                        </span>
                      ) : (
                        <span className="text-[9px] text-green-400 border border-green-900 px-1.5 py-0.5 rounded font-bold">
                          FREE
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-[9px] text-green-400/80 font-mono mt-0.5 block">
                    {model.id}
                  </span>
                  <span className="text-[9px] text-green-600 mt-1 block">
                    {model.description}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* AI STRENGTH & DRIFT-CONTROL CALIBRATION TOGGLE */}
        <section className="mb-6 bg-black/50 p-4 rounded border border-green-900/80">
          <div className="flex flex-wrap items-center justify-between border-b border-green-800 pb-2 mb-3 gap-2">
            <h2 className="text-sm font-bold uppercase text-green-300">
              AI Strength &amp; Drift-Control Shield
            </h2>
            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
              rateLimiterStatus.isDriftLockoutActive
                ? "bg-red-950 text-red-300 border-red-700"
                : rateLimiterStatus.consecutiveDrifts > 0
                ? "bg-amber-950 text-amber-300 border-amber-700"
                : "bg-emerald-950/70 text-emerald-300 border-emerald-700"
            }`}>
              {rateLimiterStatus.isDriftLockoutActive
                ? `Lockout Active (${rateLimiterStatus.driftLockoutRemainingSec}s)`
                : `Drifts: ${rateLimiterStatus.consecutiveDrifts}/${rateLimiterStatus.maxConsecutiveDrifts} · Session: ${rateLimiterStatus.totalSessionDrifts}`}
            </span>
          </div>
          <p className="text-[10px] text-green-500 mb-3">
            Select quota strength and reasoning depth. Recalibrated safeguards automatically step down strength and engage temporary cooldown containment if model drift is detected:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(["Light", "Medium", "Heavy"] as AIStrength[]).map((level) => {
              const policy = STRENGTH_POLICIES[level];
              const isSelected = strength === level;
              const subtitle =
                level === "Light"
                  ? "Zero-Spike & Strict Drift Lock"
                  : level === "Medium"
                  ? "Balanced Pace & Auto Step-Down"
                  : "High Throughput & Guarded Cap";

              return (
                <button
                  key={level}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setStrength(level);
                    GeminiSystem.setStrength(level);
                    playProceduralSound("tick");
                  }}
                  className={`text-left p-3 rounded border transition min-h-[44px] flex flex-col justify-between ${
                    isSelected
                      ? "bg-green-900/80 border-green-400 text-white shadow-[0_0_12px_rgba(34,197,94,0.35)]"
                      : "bg-zinc-900/60 border-green-900/60 text-green-300 hover:border-green-600"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase">{level}</span>
                    {isSelected && (
                      <span className="text-[9px] bg-green-500 text-black px-1.5 py-0.5 rounded font-extrabold">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <span className="text-[9px] text-green-400 mt-1 block font-semibold">
                    {subtitle}
                  </span>
                  <div className="text-[9px] text-green-600 mt-1.5 space-y-0.5 font-mono">
                    <div>Cooldown: {policy.minCooldownMs / 1000}s · Burst: {policy.capacity}/min</div>
                    <div>Floor: {policy.quotaFloorPercent}% · Drift Cap: {policy.maxConsecutiveDrifts}</div>
                    <div>Thinking: {policy.thinkingLevel}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {(rateLimiterStatus.autoDownshiftedFrom || rateLimiterStatus.isDriftLockoutActive) && (
            <div className="mt-3 p-2.5 rounded bg-amber-950/50 border border-amber-700/80 flex flex-wrap items-center justify-between gap-2 text-[10px] text-amber-200">
              <span>
                {rateLimiterStatus.isDriftLockoutActive
                  ? `Containment pause active (${rateLimiterStatus.driftLockoutRemainingSec}s left) to prevent repeated model drift.`
                  : `Drift Containment automatically stepped strength down from ${rateLimiterStatus.autoDownshiftedFrom} to ${rateLimiterStatus.strength}.`}
              </span>
              <button
                type="button"
                onClick={() => {
                  GeminiSystem.resetDriftLockout();
                  playProceduralSound("tick");
                }}
                className="px-2.5 py-1 rounded bg-amber-900 hover:bg-amber-800 text-amber-100 border border-amber-500 font-bold uppercase text-[9px] min-h-[32px]"
              >
                Reset Drift Shield
              </button>
            </div>
          )}
        </section>

        {/* DATA & MODULE FETCHING TOGGLES (WHEN SUPPORTED) */}
        <section className="mb-6 bg-black/50 p-4 rounded border border-green-900/80">
          <h2 className="text-sm font-bold uppercase text-green-300 border-b border-green-800 pb-2 mb-3">
            System Manifest Context Fetching (Ahead of Time)
          </h2>
          <p className="text-[10px] text-green-500 mb-3">
            Fetch building blocks, items, sound synthesizers, and visuals to provide rich game context to Gemini when generating arenas or characters:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Building Blocks */}
            <div className="flex items-center justify-between p-2.5 bg-black/60 rounded border border-green-950">
              <span className="text-xs font-bold text-green-300">Fetch Building Blocks (when supported)</span>
              <button
                type="button"
                aria-pressed={fetchBuildingBlocks}
                onClick={() => {
                  const next = !fetchBuildingBlocks;
                  setFetchBuildingBlocks(next);
                  GeminiSystem.setFetchToggles({ buildingBlocks: next });
                  playProceduralSound("tick");
                }}
                className={`px-3 py-1.5 rounded text-xs font-bold border min-h-[44px] transition ${
                  fetchBuildingBlocks 
                    ? "bg-green-950 text-green-200 border-green-500" 
                    : "bg-black text-zinc-600 border-zinc-900"
                }`}
              >
                {fetchBuildingBlocks ? "ON" : "OFF"}
              </button>
            </div>

            {/* Items */}
            <div className="flex items-center justify-between p-2.5 bg-black/60 rounded border border-green-950">
              <span className="text-xs font-bold text-green-300">Fetch Items (when supported)</span>
              <button
                type="button"
                aria-pressed={fetchItems}
                onClick={() => {
                  const next = !fetchItems;
                  setFetchItems(next);
                  GeminiSystem.setFetchToggles({ items: next });
                  playProceduralSound("tick");
                }}
                className={`px-3 py-1.5 rounded text-xs font-bold border min-h-[44px] transition ${
                  fetchItems 
                    ? "bg-green-950 text-green-200 border-green-500" 
                    : "bg-black text-zinc-600 border-zinc-900"
                }`}
              >
                {fetchItems ? "ON" : "OFF"}
              </button>
            </div>

            {/* Sound Synthesizer */}
            <div className="flex items-center justify-between p-2.5 bg-black/60 rounded border border-green-950">
              <span className="text-xs font-bold text-green-300">Fetch BGM &amp; SFX Synth in System/Sound/ (when supported)</span>
              <button
                type="button"
                aria-pressed={fetchSound}
                onClick={() => {
                  const next = !fetchSound;
                  setFetchSound(next);
                  GeminiSystem.setFetchToggles({ sound: next });
                  playProceduralSound("tick");
                }}
                className={`px-3 py-1.5 rounded text-xs font-bold border min-h-[44px] transition ${
                  fetchSound 
                    ? "bg-green-950 text-green-200 border-green-500" 
                    : "bg-black text-zinc-600 border-zinc-900"
                }`}
              >
                {fetchSound ? "ON" : "OFF"}
              </button>
            </div>

            {/* Visuals */}
            <div className="flex items-center justify-between p-2.5 bg-black/60 rounded border border-green-950">
              <span className="text-xs font-bold text-green-300">Fetch System/Visuals/ (when supported)</span>
              <button
                type="button"
                aria-pressed={fetchVisuals}
                onClick={() => {
                  const next = !fetchVisuals;
                  setFetchVisuals(next);
                  GeminiSystem.setFetchToggles({ visuals: next });
                  playProceduralSound("tick");
                }}
                className={`px-3 py-1.5 rounded text-xs font-bold border min-h-[44px] transition ${
                  fetchVisuals 
                    ? "bg-green-950 text-green-200 border-green-500" 
                    : "bg-black text-zinc-600 border-zinc-900"
                }`}
              >
                {fetchVisuals ? "ON" : "OFF"}
              </button>
            </div>

            {/* Local Arenas */}
            <div className="flex items-center justify-between p-2.5 bg-black/60 rounded border border-green-950">
              <span className="text-xs font-bold text-green-300">Fetch local Arena/ via local game (when supported)</span>
              <button
                type="button"
                aria-pressed={fetchLocalArenas}
                onClick={() => {
                  const next = !fetchLocalArenas;
                  setFetchLocalArenas(next);
                  GeminiSystem.setFetchToggles({ localArenas: next });
                  playProceduralSound("tick");
                }}
                className={`px-3 py-1.5 rounded text-xs font-bold border min-h-[44px] transition ${
                  fetchLocalArenas 
                    ? "bg-green-950 text-green-200 border-green-500" 
                    : "bg-black text-zinc-600 border-zinc-900"
                }`}
              >
                {fetchLocalArenas ? "ON" : "OFF"}
              </button>
            </div>
          </div>
        </section>

        {/* SYSTEM INSTRUCTIONS SECTION (WITH EXPAND/COLLAPSE & FORMAT BUTTONS) */}
        <section className="mb-6 bg-black/50 p-4 rounded border border-green-900/80">
          <div className="flex flex-wrap items-center justify-between border-b border-green-800 pb-2 mb-3 gap-2">
            <h2 className="text-sm font-bold uppercase text-green-300">
              System Instructions for Gemini
            </h2>
            
            {/* Format Selection Buttons */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-green-600 uppercase mr-1">Format:</span>
              {(["markdown", "html", "text"] as const).map((fmt) => {
                const isFmtPressed = instructionsFormat === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    aria-pressed={isFmtPressed}
                    onClick={() => {
                      setInstructionsFormat(fmt);
                      GeminiSystem.setSystemInstructions(systemInstructions, fmt);
                      playProceduralSound("tick");
                    }}
                    className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase border min-h-[32px] transition ${
                      isFmtPressed
                        ? "bg-green-600 text-black border-green-400 font-extrabold"
                        : "bg-black text-green-500 border-green-900 hover:border-green-700"
                    }`}
                  >
                    {fmt.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] text-green-500">
              Provide custom system instructions to guide Gemini during world generation and character creation:
            </p>
            <button
              type="button"
              onClick={() => {
                setIsInstructionsExpanded(!isInstructionsExpanded);
                playProceduralSound("tick");
              }}
              className="px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-green-400 border border-green-800 rounded text-xs uppercase font-bold min-h-[36px] transition"
            >
              {isInstructionsExpanded ? "Collapse Instructions ▲" : "Expand Instructions ▼"}
            </button>
          </div>

          {isInstructionsExpanded && (
            <div className="mt-2 animate-fade-in">
              <textarea
                value={systemInstructions}
                onChange={(e) => {
                  setSystemInstructions(e.target.value);
                  GeminiSystem.setSystemInstructions(e.target.value, instructionsFormat);
                }}
                placeholder="Enter custom Gemini system instructions in Markdown, HTML, or plain Text..."
                rows={5}
                className="w-full bg-black border border-green-800 rounded p-3 text-xs text-green-200 font-mono focus:border-green-400 outline-none leading-relaxed"
              />
            </div>
          )}
        </section>

        {/* LEVEL GENERATION ON DEMAND & AI OPOSSUMS SWITCHES */}
        <section className="mb-6 bg-black/50 p-4 rounded border border-green-900/80">
          <h2 className="text-sm font-bold uppercase text-green-300 border-b border-green-800 pb-2 mb-3">
            Procedural Generation Controls
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Generate Levels/Arenas on demand */}
            <div className="p-3 bg-black/60 rounded border border-green-950 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-green-200">
                  Generate Levels/Arenas on Demand
                </span>
                <button
                  type="button"
                  aria-pressed={generateLevelsOnDemand}
                  onClick={() => {
                    const next = !generateLevelsOnDemand;
                    setGenerateLevelsOnDemand(next);
                    GeminiSystem.setGenerateLevelsOnDemand(next);
                    playProceduralSound("tick");
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-bold border min-h-[44px] transition ${
                    generateLevelsOnDemand
                      ? "bg-green-950 text-green-200 border-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]"
                      : "bg-black text-zinc-600 border-zinc-900 hover:border-zinc-700"
                  }`}
                >
                  {generateLevelsOnDemand ? "ON" : "OFF"}
                </button>
              </div>
              <p className="text-[9px] text-green-600">
                When ON, Gemini dynamically synthesizes custom procedural arenas and sectors ahead of time.
              </p>
            </div>

            {/* AI-Generated Opossums */}
            <div className="p-3 bg-black/60 rounded border border-green-950 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-green-200">
                  AI-Generated Opossums
                </span>
                <button
                  type="button"
                  aria-pressed={aiGeneratedOpossums}
                  onClick={() => {
                    const next = !aiGeneratedOpossums;
                    setAiGeneratedOpossums(next);
                    GeminiSystem.setAIGeneratedOpossums(next);
                    playProceduralSound("tick");
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-bold border min-h-[44px] transition ${
                    aiGeneratedOpossums
                      ? "bg-green-950 text-green-200 border-green-500"
                      : "bg-black text-zinc-600 border-zinc-900 hover:border-zinc-700"
                  }`}
                >
                  {aiGeneratedOpossums ? "ON (Default)" : "OFF"}
                </button>
              </div>
              <p className="text-[9px] text-green-600">
                Enables AI generation terminal on the Opossum Selection Screen for custom characters.
              </p>
            </div>

            {/* Google AI Learn from AI Generations (ON required) */}
            <div className="p-3 bg-black/60 rounded border border-green-950 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-green-200">
                  Google AI Learn from Generations
                </span>
                <button
                  type="button"
                  aria-pressed={googleAiLearnFromGenerations}
                  onClick={() => {
                    const next = !googleAiLearnFromGenerations;
                    setGoogleAiLearnFromGenerations(next);
                    GeminiSystem.setGoogleAiLearnFromGenerations(next);
                    playProceduralSound("tick");
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-bold border min-h-[44px] transition ${
                    googleAiLearnFromGenerations
                      ? "bg-green-950 text-green-200 border-green-500"
                      : "bg-red-950/70 text-red-200 border-red-600"
                  }`}
                >
                  {googleAiLearnFromGenerations ? "ON (Required)" : "OFF"}
                </button>
              </div>
              <p className={`text-[9px] ${googleAiLearnFromGenerations ? "text-green-600" : "text-red-300 font-bold"}`}>
                {googleAiLearnFromGenerations
                  ? "Enabled (ON) for reliable Paid/Free AI arena generation and adaptive telemetry."
                  : "Warning: Setting this to OFF prevents AI generation from working properly (especially with Paid API keys). Set back to ON."}
              </p>
            </div>

            {/* Preserve AI-Generated Arenas via Local Storage (OFF by default) */}
            <div className="p-3 bg-black/60 rounded border border-green-950 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-green-200">
                  Preserve Arenas in Local Storage
                </span>
                <button
                  type="button"
                  aria-pressed={preserveArenasLocalStorage}
                  onClick={() => {
                    const next = !preserveArenasLocalStorage;
                    setPreserveArenasLocalStorage(next);
                    GeminiSystem.setPreserveArenasLocalStorage(next);
                    playProceduralSound("tick");
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-bold border min-h-[44px] transition ${
                    preserveArenasLocalStorage
                      ? "bg-amber-950 text-amber-200 border-amber-500"
                      : "bg-black text-zinc-400 border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  {preserveArenasLocalStorage ? "ON" : "OFF (Default)"}
                </button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[9px] text-green-600">
                  Volatile RAM Disk holds the active arena with minimal RAM; toggle ON only if you also want local browser saves.
                </p>
                {GeminiLocalArenaStore.listSavedArenas().length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      GeminiLocalArenaStore.clearAll();
                      playProceduralSound("tick");
                      setNotice({ type: "info", text: "Cleared locally saved AI arenas." });
                    }}
                    className="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-green-900 text-[9px] text-green-400 font-bold uppercase shrink-0"
                  >
                    Clear Local
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* OPTIONAL: GOOGLE CLOUD PLATFORM (GCS / GCP) SHARED ARENA BUCKET */}
          {hasApiKey && (
            <div className="mt-4 p-4 bg-black/70 rounded border border-sky-800/80 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-900/60 pb-2">
                <div>
                  <h3 className="text-xs font-bold uppercase text-sky-300">
                    Optional: GCS / GCP Arena Collection (ON by Default)
                  </h3>
                  <p className="text-[9px] text-sky-400/80 mt-0.5">
                    Preserve and share generated arenas in a Google Cloud Storage bucket with predictable names (Gemini API keys are never written to GCS).
                  </p>
                </div>
                <button
                  type="button"
                  aria-pressed={gcsPreserveArenas}
                  onClick={() => {
                    const next = !gcsPreserveArenas;
                    setGcsPreserveArenas(next);
                    GeminiSystem.setGcsStorageSettings({ enabled: next });
                    playProceduralSound("tick");
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-bold border min-h-[40px] transition ${
                    gcsPreserveArenas
                      ? "bg-sky-950 text-sky-200 border-sky-500"
                      : "bg-black text-zinc-500 border-zinc-800"
                  }`}
                >
                  {gcsPreserveArenas ? "GCS: ON" : "GCS: OFF"}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px]">
                <div>
                  <label htmlFor="gcp_project_id" className="block uppercase text-sky-400 font-bold mb-1">GCP Project ID (Optional Text)</label>
                  <input
                    id="gcp_project_id"
                    type="text"
                    value={gcpProjectId}
                    onChange={(e) => {
                      setGcpProjectId(e.target.value);
                      GeminiSystem.setGcsStorageSettings({ projectId: e.target.value });
                    }}
                    placeholder="my-gcp-project-id"
                    className="w-full bg-black border border-sky-900 rounded px-2.5 py-2 text-white font-mono text-xs focus:border-sky-400 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="gcp_bucket_name" className="block uppercase text-sky-400 font-bold mb-1">GCS Bucket Name</label>
                  <input
                    id="gcp_bucket_name"
                    type="text"
                    value={gcpBucketName}
                    onChange={(e) => {
                      setGcpBucketName(e.target.value);
                      GeminiSystem.setGcsStorageSettings({ bucketName: e.target.value });
                    }}
                    placeholder="opossum-ride-adventure-world-states"
                    className="w-full bg-black border border-sky-900 rounded px-2.5 py-2 text-white font-mono text-xs focus:border-sky-400 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="gcp_location" className="block uppercase text-sky-400 font-bold mb-1">GCS Region / Location</label>
                  <input
                    id="gcp_location"
                    type="text"
                    value={gcpLocation}
                    onChange={(e) => {
                      setGcpLocation(e.target.value);
                      GeminiSystem.setGcsStorageSettings({ location: e.target.value });
                    }}
                    placeholder="us-central1"
                    className="w-full bg-black border border-sky-900 rounded px-2.5 py-2 text-white font-mono text-xs focus:border-sky-400 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="gcp_object_prefix" className="block uppercase text-sky-400 font-bold mb-1">Bucket Folder Prefix</label>
                  <input
                    id="gcp_object_prefix"
                    type="text"
                    value={gcpObjectPrefix}
                    onChange={(e) => {
                      setGcpObjectPrefix(e.target.value);
                      GeminiSystem.setGcsStorageSettings({ objectPrefix: e.target.value });
                    }}
                    placeholder="arenas/"
                    className="w-full bg-black border border-sky-900 rounded px-2.5 py-2 text-white font-mono text-xs focus:border-sky-400 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="gcp_storage_class" className="block uppercase text-sky-400 font-bold mb-1">Storage Class</label>
                  <input
                    id="gcp_storage_class"
                    type="text"
                    value={gcpStorageClass}
                    onChange={(e) => {
                      const val = e.target.value.toUpperCase() as GcsStorageClass;
                      setGcpStorageClass(val);
                      GeminiSystem.setGcsStorageSettings({ storageClass: val });
                    }}
                    placeholder="STANDARD"
                    className="w-full bg-black border border-sky-900 rounded px-2.5 py-2 text-white font-mono text-xs focus:border-sky-400 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="gcp_access_token" className="block uppercase text-sky-400 font-bold mb-1">Volatile GCS OAuth Token (RAM Only)</label>
                  <input
                    id="gcp_access_token"
                    type="password"
                    autoComplete="off"
                    value={gcpAccessToken}
                    onChange={(e) => {
                      setGcpAccessToken(e.target.value);
                      GeminiGcp.setVolatileCredentials({ accessToken: e.target.value });
                    }}
                    placeholder="Optional ya29... OAuth token (never saved)"
                    className="w-full bg-black border border-sky-900 rounded px-2.5 py-2 text-white font-mono text-xs focus:border-sky-400 outline-none"
                  />
                </div>
              </div>
              <div className="text-[10px]">
                <label htmlFor="gcp_signed_url" className="block uppercase text-sky-400 font-bold mb-1">Optional Signed Endpoint / Upload URL (RAM Only)</label>
                <input
                  id="gcp_signed_url"
                  type="text"
                  autoComplete="off"
                  value={gcpSignedEndpointUrl}
                  onChange={(e) => {
                    setGcpSignedEndpointUrl(e.target.value);
                    GeminiGcp.setVolatileCredentials({ signedEndpointUrl: e.target.value });
                  }}
                  placeholder="Optional https://... signed GCS URL or proxy endpoint"
                  className="w-full bg-black border border-sky-900 rounded px-2.5 py-2 text-white font-mono text-xs focus:border-sky-400 outline-none"
                />
              </div>
            </div>
          )}
        </section>

        {/* AI VISUALS MODE SECTION */}
        <section className="mb-6 bg-black/50 p-4 rounded border border-green-900/80">
          <h2 className="text-sm font-bold uppercase text-green-300 border-b border-green-800 pb-2 mb-3">
            AI Visuals Mode
          </h2>
          <p className="text-[10px] text-green-500 mb-3">
            Select a scientific rendering system. The Simulated 3-D (recommended) mode is the default setting so Gemini can generate arenas cleanly with calibrated perspective and spatial curvature.
          </p>

          <div className="flex flex-col gap-2">
            {visibleVisualModes.map(({ mode, isHighPower }) => {
              const isPressed = visualsMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={isPressed}
                  onClick={() => {
                    setVisualsMode(mode);
                    GeminiSystem.setVisualsMode(mode);
                    playProceduralSound("tick");
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded text-xs font-mono uppercase font-bold transition flex items-center justify-between border min-h-[44px] ${
                    isPressed
                      ? "bg-green-900/80 text-white border-green-400 shadow-[0_0_12px_rgba(34,197,94,0.4)]"
                      : "bg-zinc-900/60 text-green-400 border-green-900/60 hover:border-green-700"
                  }`}
                >
                  <span>{mode}</span>
                  {isPressed && <span className="text-[10px] bg-green-500 text-black px-2 py-0.5 rounded font-extrabold">ACTIVE</span>}
                  {isHighPower && !isPressed && <span className="text-[9px] text-amber-400 border border-amber-900 px-1.5 py-0.5 rounded">PAID</span>}
                </button>
              );
            })}
          </div>
        </section>

        <hr className="border-green-900 mb-6" />

        <section className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase text-green-500 border-b border-green-900 pb-1">Mandatory Presets</h3>
              <ul className="text-[10px] space-y-1 text-green-400">
                <li className="flex justify-between"><span>Profanity Block:</span> <span className="text-green-200">TRUE (Locked)</span></li>
                <li className="flex justify-between"><span>Erotica-Free:</span> <span className="text-green-200">TRUE (Locked)</span></li>
                <li className="flex justify-between"><span>Babylon-Free:</span> <span className="text-green-200">TRUE</span></li>
              </ul>
            </div>

            {/* ADJUSTABLE SETTINGS: Hidden until API Key is provided and Set/Tested */}
            {showAdjustableSwitches ? (
              <div className="space-y-2 animate-fade-in">
                <h3 className="text-xs font-bold uppercase text-green-500 border-b border-green-900 pb-1">Adjustable Settings</h3>
                <div className="space-y-2 text-[10px]">
                  <div className="flex items-center justify-between">
                    <label htmlFor="ai_strength" className="text-green-300 font-semibold">AI Strength &amp; Quota Shield:</label>
                    <select 
                      id="ai_strength"
                      value={strength}
                      onChange={(e) => {
                        const val = e.target.value as AIStrength;
                        setStrength(val);
                        GeminiSystem.setStrength(val);
                        playProceduralSound("tick");
                      }}
                      className="bg-black border border-green-700 rounded px-2 py-1 text-green-200 text-[10px] focus:outline-none focus:border-green-400"
                    >
                      <option value="Light">Light (18s Cooldown · Drift Cap 1)</option>
                      <option value="Medium">Medium (8s Cooldown · Drift Cap 2)</option>
                      <option value="Heavy">Heavy (4s Cooldown · Drift Cap 3)</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <label>Cloud TTS:</label>
                    <div className="flex items-center gap-2">
                      {cloudTTS && (
                        <select
                          value={ttsVoice}
                          onChange={(e) => {
                            const v = e.target.value as any;
                            setTtsVoice(v);
                            GeminiSystem.setSmartTTS(cloudTTS, v);
                            playProceduralSound("tick");
                          }}
                          className="bg-black border border-green-800 rounded px-1 text-[10px] text-green-200 h-[36px]"
                        >
                          <option value="Kore">Voice: Kore</option>
                          <option value="Zephyr">Voice: Zephyr</option>
                          <option value="Puck">Voice: Puck</option>
                          <option value="Charon">Voice: Charon</option>
                          <option value="Fenrir">Voice: Fenrir</option>
                        </select>
                      )}
                      <button 
                        type="button"
                        onClick={() => {
                          const next = !cloudTTS;
                          setCloudTTS(next);
                          GeminiSystem.setSmartTTS(next);
                        }}
                        className={`px-2 py-1 rounded border min-h-[36px] ${cloudTTS ? 'border-green-500 text-green-200 bg-green-950' : 'border-green-900 text-green-800 bg-black'}`}
                      >
                        {cloudTTS ? "ON" : "OFF"}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <label>Smart Visuals:</label>
                    <button 
                      type="button"
                      onClick={() => setSmartVisuals(!smartVisuals)}
                      className={`px-2 py-1 rounded border min-h-[36px] ${smartVisuals ? 'border-green-500 text-green-200 bg-green-950' : 'border-green-900 text-green-800 bg-black'}`}
                    >
                      {smartVisuals ? "ON" : "OFF"}
                    </button>
                  </div>
                  
                  {/* GEMINI LIVE TOGGLE */}
                  <div className="flex items-center justify-between border-t border-green-900/40 pt-2">
                    <label className="text-green-300 font-bold">Gemini Live (Shift-C):</label>
                    <button 
                      type="button"
                      onClick={() => {
                        const next = !liveEnabled;
                        setLiveEnabled(next);
                        GeminiSystem.setLiveEnabled(next);
                      }}
                      className={`px-2 py-1 rounded border min-h-[36px] ${liveEnabled ? 'border-green-500 text-green-200 bg-green-950 shadow-[0_0_8px_rgba(34,197,94,0.3)]' : 'border-green-900 text-green-800 bg-black'}`}
                    >
                      {liveEnabled ? "ON" : "OFF"}
                    </button>
                  </div>
                  
                  {/* SMART MP3 TOGGLE: Shown only for Paid tier when switches are active */}
                  {isPaid && (
                    <div className="flex items-center justify-between border-t border-green-900/40 pt-2">
                      <label className="text-amber-300 font-bold">Smart MP3 (Paid Feature):</label>
                      <button 
                        type="button"
                        onClick={() => {
                          const next = !smartMP3;
                          setSmartMP3(next);
                          GeminiSystem.setSmartMP3(next);
                        }}
                        className={`px-2 py-1 rounded border min-h-[36px] ${smartMP3 ? 'border-amber-400 text-amber-200 bg-amber-950' : 'border-amber-900 text-amber-700 bg-black'}`}
                      >
                        {smartMP3 ? "ON" : "OFF"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-2 p-3 bg-black/30 rounded border border-green-950">
                <h3 className="text-xs font-bold uppercase text-green-700 border-b border-green-950 pb-1">Adjustable Settings</h3>
                <p className="text-[10px] text-green-600 italic">
                  Insert API key and activate "Set" or "Test" to reveal adjustable function controls (Cloud TTS, Smart Visuals, Smart MP3, Gemini Live).
                </p>
              </div>
            )}
          </div>

          {/* REAL-TIME QUOTA MONITOR & TEXT STATS */}
          <div className="bg-black/60 p-4 rounded border border-green-900">
            <h3 className="text-sm font-bold uppercase text-green-300 mb-2">Real-Time Quota &amp; Token Statistics</h3>
            <p className="text-[10px] text-green-500 leading-relaxed mb-3">
              This screen-reader accessible stat feed updates in real-time. Connected Status: {status === "Connected" ? "ACTIVE_LINK" : status === "Error" ? "ERROR" : "DISCONNECTED"}. Active Model: {stats.selectedModel}. Strength: {stats.strength} (Thinking: {rateLimiterStatus.thinkingLevel}).
            </p>
            {stats.lastError && (
              <p className="text-[10px] text-red-300 bg-red-950/50 border border-red-800 rounded p-2 mb-3">
                Last API Diagnostic: {stats.lastError}
                {stats.apiErrorBackoffRemainingSec > 0 ? ` (Backoff pause: ${stats.apiErrorBackoffRemainingSec}s)` : ""}
              </p>
            )}
            <div className="text-[10px] font-mono grid grid-cols-2 md:grid-cols-3 gap-3">
              <div className="bg-zinc-900/60 p-2 rounded border border-green-900/50">
                <span className="text-green-600 block">TOTAL REQUESTS:</span>
                <span className="text-white text-xs font-bold">{stats.totalRequests}</span>
              </div>
              <div className="bg-zinc-900/60 p-2 rounded border border-green-900/50">
                <span className="text-green-600 block">INPUT TOKENS:</span>
                <span className="text-white text-xs font-bold">{stats.totalInputTokens}</span>
              </div>
              <div className="bg-zinc-900/60 p-2 rounded border border-green-900/50">
                <span className="text-green-600 block">OUTPUT TOKENS:</span>
                <span className="text-white text-xs font-bold">{stats.totalOutputTokens}</span>
              </div>
              <div className="bg-zinc-900/60 p-2 rounded border border-green-900/50">
                <span className="text-green-600 block">TOTAL TOKENS:</span>
                <span className="text-white text-xs font-bold">{stats.totalTokens}</span>
              </div>
              <div className="bg-zinc-900/60 p-2 rounded border border-green-900/50">
                <span className="text-green-600 block">QUOTA REMAINING:</span>
                <span className="text-white text-xs font-bold">{stats.quotaPercent.toFixed(1)}% ({stats.currentQuotaCalls}/{stats.maxQuotaCalls})</span>
              </div>
              <div className="bg-zinc-900/60 p-2 rounded border border-green-900/50">
                <span className="text-green-600 block">ACTIVE MODEL &amp; SHIELD:</span>
                <span className="text-white text-[10px] font-bold truncate block">{stats.selectedModel} ({stats.strength})</span>
              </div>
            </div>
          </div>

          {/* PLAYER-CONTROLLED EXTERNAL SUBSYSTEMS: GOOGLE SHOPPING & PLAY BOOKS */}
          <div className="p-4 bg-zinc-950/80 rounded border border-green-900/60 space-y-3">
            <div className="border-b border-green-900/40 pb-2">
              <h3 className="text-sm font-bold uppercase text-green-300">
                Player-Controlled External Subsystems
              </h3>
              <p className="text-[10px] text-green-500">
                Google Shopping &amp; Play Books explorers are player-driven, completely silent for native screen readers, and safe for active gameplay.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  playProceduralSound("tick");
                  setShowShoppingModal(true);
                }}
                className="p-3 bg-stone-900 hover:bg-stone-800 border border-emerald-600/60 rounded-xl text-left transition flex items-center justify-between group min-h-[48px]"
                aria-label="Open Google Shopping & Field Equipment Modal"
              >
                <div>
                  <div className="text-xs font-bold text-emerald-300 group-hover:text-emerald-200">
                    Google Shopping &amp; Field Gear
                  </div>
                  <div className="text-[10px] text-stone-400">
                    Marsupial care supplies &amp; FTC fair-price monitored
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded bg-emerald-950 border border-emerald-700 text-emerald-300">
                  Open
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playProceduralSound("tick");
                  setShowBooksModal(true);
                }}
                className="p-3 bg-stone-900 hover:bg-stone-800 border border-indigo-600/60 rounded-xl text-left transition flex items-center justify-between group min-h-[48px]"
                aria-label="Open Google Play Books & Literature Library Modal"
              >
                <div>
                  <div className="text-xs font-bold text-indigo-300 group-hover:text-indigo-200">
                    Google Play Books Library
                  </div>
                  <div className="text-[10px] text-stone-400">
                    Marsupial biology treatises, Zion &amp; forest stories
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded bg-indigo-950 border border-indigo-700 text-indigo-300">
                  Open
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playProceduralSound("tick");
                  setShowYouTubeModal(true);
                }}
                className="p-3 bg-stone-900 hover:bg-stone-800 border border-amber-600/60 rounded-xl text-left transition flex items-center justify-between group min-h-[48px]"
                aria-label="Open The Zion Way & Babylon-Free YouTube Explorer Modal"
              >
                <div>
                  <div className="text-xs font-bold text-amber-300 group-hover:text-amber-200">
                    The Zion Way YouTube Explorer
                  </div>
                  <div className="text-[10px] text-stone-400">
                    Nyabinghi drumming, Ital livity &amp; Babylon-Free wisdom
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded bg-amber-950 border border-amber-700 text-amber-300">
                  Open
                </span>
              </button>
            </div>
          </div>

          <div className="flex justify-center gap-4 pt-2">
            <button 
              type="button"
              onClick={handleSet}
              className="cursor-pointer bg-green-500 hover:bg-green-400 text-black px-10 py-3 rounded text-sm font-bold uppercase transition shadow-lg min-h-[44px]"
            >
              {isConfigured ? "Save Changes" : "Set Configuration"}
            </button>
            <button 
              type="button"
              onClick={() => {
                playProceduralSound("tick");
                onClose();
              }}
              className="cursor-pointer bg-zinc-900 hover:bg-zinc-800 text-green-400 px-6 py-3 rounded text-sm font-bold uppercase transition border border-green-900 min-h-[44px]"
            >
              Close
            </button>
          </div>
        </section>
      </div>

      {/* On-Demand Player-Controlled Modals */}
      {showShoppingModal && (
        <GeminiShoppingModal
          isOpen={showShoppingModal}
          onClose={() => setShowShoppingModal(false)}
        />
      )}

      {showBooksModal && (
        <GeminiPlayBooksModal
          isOpen={showBooksModal}
          onClose={() => setShowBooksModal(false)}
        />
      )}

      {showYouTubeModal && (
        <GeminiYouTubeModal
          isOpen={showYouTubeModal}
          onClose={() => setShowYouTubeModal(false)}
        />
      )}
    </div>
  );
};
