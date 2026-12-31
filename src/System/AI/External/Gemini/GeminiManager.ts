/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FeralPigManager, FeralPigEntity } from "../../../../Characters/Pigs/Feral";
import {
  AIVisualsMode,
  AITier,
  SystemInstructionFormat,
  TTSVoice,
  AIStrength,
  GeminiConfig,
  DEFAULT_GEMINI_MODEL,
  GEMINI_DEFAULT_VALUES,
  createDefaultGeminiConfig,
  resolveGeminiConfigWithDefaults
} from "./Defaults";
import {
  AVAILABLE_GEMINI_MODELS,
  ThinkingLevel,
  normalizeGeminiApiKey
} from "./Models";
import { TokenBucketRateLimiter } from "./RateLimiter";
import { SmartArenaRamDisk } from "./Smart_Arenas/RamDisk";
import type { GcsBucketConfig, GcpVolatileCredentials } from "./GCP/Types";
import {
  GeminiExecuteResponse,
  GeminiVerificationResult,
  GeminiStreamProgressEvent,
  executeGeminiProxyCall,
  parseGeminiJsonResponse
} from "./ProxyClient";
import { SystemFetchManifest } from "./Data_Fetcher";
import {
  SmartLevels,
  SmartLeaderboard,
  SmartSky,
  SmartPathSurface,
  SmartArenas,
  GeminiGeneral,
  GeminiVisuals,
  GeminiSound,
  GeminiInput,
  GeminiData,
  GeminiBuildingBlocks,
  GeminiWorld,
  GeminiObstacles,
  GeminiFlooring,
  GeminiCeiling,
  GeminiWallsAndBarriers,
  GeminiDoors,
  GeminiWindows,
  GeminiRampsAndStairways,
  GeminiElevators,
  GeminiItems,
  GeminiCharacters,
  GeminiArenasSubsystem,
  GeminiPhysicsEngine,
  GeminiAudioSynth,
  GeminiVFXRenderer,
  GeminiBehaviorTrees,
  GeminiTelemetryAnalytics,
  GeminiCacheManager,
  GeminiMultiAgentCoordination,
  GeminiProceduralGenerator,
  GeminiLocalStorage,
  GeminiRegistry,
  GeminiMasterVolumeControl,
  GeminiCloudStorage,
  GeminiEngine,
  GeminiUI,
  GeminiHardwareVirtualization,
  GeminiDataFetcher,
  GeminiSecurity,
  GeminiSafety,
  GeminiFun,
  GeminiTeaParty,
  GeminiShopping,
  GeminiPlay,
  GeminiYouTube,
  GeminiLive,
  GeminiGcp,
  GeminiMaps,
  GeminiExternalPythonValidator,
  GeminiExternalGOOrchestrator
} from "./Subsystems";

export class GeminiManager {
  private connectedKeyValid: boolean = false;
  private config: GeminiConfig | null = null;
  private callCount: number = 0;
  private totalRequests: number = 0;
  private totalInputTokens: number = 0;
  private totalOutputTokens: number = 0;
  private totalTokens: number = 0;
  private readonly MAX_QUOTA = 1000;
  private listeners: (() => void)[] = [];
  private cachedManifest: SystemFetchManifest | null = null;
  private rateLimiter: TokenBucketRateLimiter = new TokenBucketRateLimiter("Medium");
  private ttsRateLimiter: TokenBucketRateLimiter = new TokenBucketRateLimiter("Medium");
  private memoizationCache: Map<string, { result: any; timestamp: number }> = new Map();
  private ttsCache: Map<string, { audio: string; timestamp: number }> = new Map();
  private inFlightTtsRequests: Map<string, Promise<string | null>> = new Map();
  private lastError: string | null = null;
  private consecutiveApiErrors: number = 0;
  private apiErrorCooldownUntil: number = 0;
  private proxyEndpointConfirmed: boolean = false;
  private recentCallTimestamps: number[] = [];

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  public createPseudorandom(seed: number): () => number {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  public async initialize(config: GeminiConfig): Promise<boolean> {
    try {
      const trimmedKey = normalizeGeminiApiKey(config.apiKey || "");
      const resolvedConfig = resolveGeminiConfigWithDefaults(config, trimmedKey);
      this.config = resolvedConfig;

      this.rateLimiter.setStrength(resolvedConfig.strength);
      this.ttsRateLimiter.setStrength(resolvedConfig.strength);
      this.lastError = null;
      this.consecutiveApiErrors = 0;
      this.apiErrorCooldownUntil = 0;

      GeminiGcp.updateStorageConfig({
        enabled: resolvedConfig.gcsPreserveArenas,
        projectId: resolvedConfig.gcpProjectId,
        bucketName: resolvedConfig.gcpBucketName,
        location: resolvedConfig.gcpLocation,
        storageClass: resolvedConfig.gcpStorageClass,
        objectPrefix: resolvedConfig.gcpObjectPrefix
      });

      if (trimmedKey.length > 0) {
        this.connectedKeyValid = true;
        this.refreshSystemManifest();
      } else {
        this.connectedKeyValid = false;
        SmartArenaRamDisk.purgeAll();
        GeminiGcp.clearVolatileCredentials();
      }

      console.log(
        `Gemini Subsystem: Scientific Refinement Initialized (${resolvedConfig.tier} Tier, Model: ${resolvedConfig.selectedModel}, Strength: ${resolvedConfig.strength}, Cloud TTS: ${resolvedConfig.cloudTTS ? "ON" : "OFF"}, AI Learn: ${resolvedConfig.googleAiLearnFromGenerations ? "ON" : "OFF"}, GCS: ${resolvedConfig.gcsPreserveArenas ? "ON" : "OFF"}, LocalStore: ${resolvedConfig.preserveArenasLocalStorage ? "ON" : "OFF"}).`
      );
      this.notifyListeners();
      return true;
    } catch (error) {
      console.error("Gemini Initialization Failed:", error);
      return false;
    }
  }

  public preWarmAheadOfTimeCapabilities(): { status: string; modelsCount: number; timestamp: string } {
    this.refreshSystemManifest();
    const ready = this.isReady();
    console.log(`[Gemini AOT Pre-Warm] Subsystem status: ${ready ? "READY" : "STANDBY"}, Models catalogued: ${AVAILABLE_GEMINI_MODELS.length}`);
    return {
      status: ready ? "AOT_PRE_WARMED_ACTIVE" : "AOT_PRE_WARMED_STANDBY",
      modelsCount: AVAILABLE_GEMINI_MODELS.length,
      timestamp: new Date().toISOString()
    };
  }

  public async executeGenerateContent(params: {
    model?: string;
    contents: any;
    config?: Record<string, any>;
    apiVersion?: "v1" | "v1beta";
    bypassErrorCooldown?: boolean;
    suppressGlobalBackoff?: boolean;
    signal?: AbortSignal;
    timeoutMs?: number;
    stream?: boolean;
    inactivityTimeoutMs?: number;
    onStreamProgress?: (event: GeminiStreamProgressEvent) => void;
  }): Promise<GeminiExecuteResponse> {
    const apiKey = (this.config?.apiKey || "").trim();
    if (!apiKey) {
      throw new Error("Missing Gemini API Key. Configure your key in Insert AI.");
    }

    if (params.signal?.aborted) {
      throw new DOMException("Aborted", "AbortError");
    }

    const now = Date.now();
    if (!params.bypassErrorCooldown && !params.suppressGlobalBackoff && now < this.apiErrorCooldownUntil) {
      const waitSec = Math.ceil((this.apiErrorCooldownUntil - now) / 1000);
      throw new Error(`API error backoff active (${waitSec}s remaining): ${this.lastError || "Previous request failed"}`);
    }

    try {
      const response = await executeGeminiProxyCall({
        apiKey,
        model: params.model || this.config?.selectedModel || DEFAULT_GEMINI_MODEL,
        contents: params.contents,
        config: params.config,
        apiVersion: params.apiVersion,
        signal: params.signal,
        timeoutMs: params.timeoutMs,
        stream: params.stream,
        inactivityTimeoutMs: params.inactivityTimeoutMs,
        onStreamProgress: params.onStreamProgress,
        proxyEndpointConfirmed: this.proxyEndpointConfirmed,
        onProxyConfirmed: () => {
          this.proxyEndpointConfirmed = true;
        },
        recordUsage: (inTokens, outTokens) => {
          this.recordUsage(inTokens, outTokens);
        }
      });

      if (!params.suppressGlobalBackoff) {
        this.consecutiveApiErrors = 0;
        this.apiErrorCooldownUntil = 0;
        this.lastError = null;
      }

      return response;
    } catch (error: any) {
      if (error?.name === "AbortError") {
        throw error;
      }
      if (!params.suppressGlobalBackoff) {
        const statusCode = Number(error?.statusCode || error?.status || 500);
        const errMsg = error?.message || "Unknown Gemini API Error";
        const isTransient =
          Boolean(error?.isTransient) ||
          statusCode === 502 ||
          statusCode === 503 ||
          statusCode === 504 ||
          statusCode === 499 ||
          /non-JSON response|server may be restarting|gateway|timeout|timed out|deadline|econnreset|network/i.test(errMsg);

        this.lastError = errMsg;
        if (isTransient) {
          // Transient demand spikes, timeouts, or server wake-ups only warrant a brief 2s pause, never a 15-60s lockout
          this.apiErrorCooldownUntil = Date.now() + 2000;
        } else {
          this.consecutiveApiErrors += 1;
          const backoffMs = Math.min(60000, 15000 * this.consecutiveApiErrors);
          this.apiErrorCooldownUntil = Date.now() + backoffMs;
        }
        this.notifyListeners();
      }
      throw error;
    }
  }

  public parseJsonResponse<T = any>(rawText: string, finishReason?: string | null): T {
    return parseGeminiJsonResponse<T>(rawText, finishReason);
  }

  public async verifyConnection(): Promise<GeminiVerificationResult> {
    const selected = this.config?.selectedModel || DEFAULT_GEMINI_MODEL;
    const testModel =
      selected.includes("-tts") || selected.includes("image") || selected.includes("nano-banana") || selected.includes("-live")
        ? DEFAULT_GEMINI_MODEL
        : selected;

    try {
      const result = await this.executeGenerateContent({
        model: testModel,
        contents: "Respond with OK",
        config: this.buildModelRequestConfig(testModel, {
          maxOutputTokens: 256,
          thinkingLevel: ThinkingLevel.LOW
        }),
        bypassErrorCooldown: true
      });
      this.connectedKeyValid = true;
      this.notifyListeners();
      return {
        ok: true,
        statusCode: 200,
        modelUsed: result.modelUsed,
        latencyMs: result.latencyMs,
        sampleText: result.text.trim()
      };
    } catch (error: any) {
      const statusCode = Number(error?.statusCode) || 500;
      const reason = typeof error?.reason === "string" ? error.reason : undefined;
      const keyDiag = typeof error?.keyDiagnostic === "string" ? error.keyDiagnostic : undefined;
      const baseMsg = error?.message || "Failed to connect to Gemini API.";
      const isAuthFailure =
        statusCode === 400 && (reason === "API_KEY_INVALID" || /API key not valid/i.test(baseMsg)) ||
        statusCode === 401 ||
        statusCode === 403;

      if (isAuthFailure) {
        this.connectedKeyValid = false;
        this.notifyListeners();
      }

      const diagnosticParts = [
        reason ? `[${reason}]` : null,
        baseMsg,
        keyDiag ? `(${keyDiag})` : null
      ].filter(Boolean);

      return {
        ok: false,
        statusCode,
        modelUsed: testModel,
        error: diagnosticParts.join(" ")
      };
    }
  }

  public async generateSpeech(text: string, signal?: AbortSignal): Promise<string | null> {
    if (!this.isReady() || !this.config?.cloudTTS) return null;
    if (signal?.aborted) return null;

    const cleanText = (text || "").trim();
    if (!cleanText) return null;

    const policy = this.ttsRateLimiter.getPolicy();
    const voice = this.config.ttsVoice || "Kore";
    const model = this.config.selectedModel?.includes("-tts")
      ? this.config.selectedModel
      : "gemini-3.8-flash-lite-tts";

    const ttsKey = `${model}:${voice}:${cleanText}`;
    const cachedAudio = this.ttsCache.get(ttsKey);
    if (cachedAudio && (Date.now() - cachedAudio.timestamp) < policy.cacheTTLMs) {
      return cachedAudio.audio;
    }

    const existingInFlight = this.inFlightTtsRequests.get(ttsKey);
    if (existingInFlight) {
      return existingInFlight;
    }

    if (Date.now() < this.apiErrorCooldownUntil) {
      return null;
    }

    const quota = this.getQuotaStatus();
    if (quota.percent <= policy.quotaFloorPercent || quota.current <= 0) {
      return null;
    }

    const consumption = this.ttsRateLimiter.tryConsume();
    if (!consumption.allowed) {
      return null;
    }

    const requestPromise = (async (): Promise<string | null> => {
      try {
        const response = await this.executeGenerateContent({
          model,
          apiVersion: "v1beta",
          suppressGlobalBackoff: true,
          signal,
          contents: [
            {
              role: "user",
              parts: [{ text: cleanText }]
            }
          ],
          config: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: voice }
              }
            }
          }
        });

        if (signal?.aborted) return null;

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          if (this.ttsCache.size >= 60) {
            const oldestKey = this.ttsCache.keys().next().value;
            if (oldestKey) this.ttsCache.delete(oldestKey);
          }
          this.ttsCache.set(ttsKey, { audio: base64Audio, timestamp: Date.now() });
          return base64Audio;
        }
        return null;
      } catch (error: any) {
        if (error?.name === "AbortError") {
          return null;
        }
        console.warn("Gemini TTS Generation suppressed -> local Web Speech:", error?.message || error);
        return null;
      } finally {
        this.inFlightTtsRequests.delete(ttsKey);
      }
    })();

    this.inFlightTtsRequests.set(ttsKey, requestPromise);
    return requestPromise;
  }

  public buildModelRequestConfig(
    modelId: string,
    options?: {
      systemInstruction?: string;
      maxOutputTokens?: number;
      responseMimeType?: string;
      temperature?: number;
      thinkingLevel?: ThinkingLevel;
    }
  ): Record<string, any> {
    const policy = this.rateLimiter.getPolicy();
    const isGemini4Reasoning =
      modelId === "gemini-4-hydrogen" ||
      modelId === "gemini-4-neon" ||
      modelId === "gemini-4-argon" ||
      modelId === "gemini-4-carbon";
    const isGemini3Reasoning =
      modelId === "gemini-3.8-flash" ||
      modelId === "gemini-3.1-pro-preview";
    const isGemini4Family = modelId.startsWith("gemini-4-");
    const isStructuredJson = options?.responseMimeType === "application/json";

    const requestedMaxTokens = options?.maxOutputTokens ?? policy.maxOutputTokens;
    const effectiveMaxTokens = isStructuredJson
      ? Math.max(requestedMaxTokens, 6144)
      : requestedMaxTokens;

    const reqConfig: Record<string, any> = {
      maxOutputTokens: effectiveMaxTokens
    };

    if (options?.systemInstruction) {
      reqConfig.systemInstruction = options.systemInstruction;
    }
    if (options?.responseMimeType) {
      reqConfig.responseMimeType = options.responseMimeType;
    }
    if (!isGemini4Family && options?.temperature !== undefined) {
      reqConfig.temperature = options.temperature;
    }
    if (isGemini4Reasoning || isGemini3Reasoning) {
      const chosenThinking =
        options?.thinkingLevel ?? (isStructuredJson ? ThinkingLevel.LOW : policy.thinkingLevel);
      reqConfig.thinkingConfig = {
        thinkingLevel: chosenThinking
      };
    }

    return reqConfig;
  }

  public recordDriftIncident(params: {
    modelId?: string;
    userPrompt: string;
    rawOutput: string;
    sourceModule: string;
    violationRules: string[];
    cacheKeyToEvict?: string;
  }) {
    const resolvedModel = params.modelId || this.config?.selectedModel || DEFAULT_GEMINI_MODEL;
    const driftHandled = GeminiSafety.handleModelDrift({
      modelId: resolvedModel,
      userPrompt: params.userPrompt,
      rawOutput: params.rawOutput,
      sourceModule: params.sourceModule,
      violationRules: params.violationRules
    });

    if (params.cacheKeyToEvict) {
      this.memoizationCache.delete(params.cacheKeyToEvict);
    }

    const enforcement = this.rateLimiter.recordDriftAndEnforce();
    if (this.config && enforcement.downshiftedFrom) {
      this.config.strength = enforcement.currentStrength;
    }
    this.notifyListeners();

    return { driftHandled, enforcement };
  }

  public recordCleanResponse(): void {
    this.rateLimiter.recordCleanSuccess();
    this.notifyListeners();
  }

  public resetDriftLockout(): void {
    this.rateLimiter.resetDriftContainment();
    this.notifyListeners();
  }

  public async askLive(prompt: string, context: string): Promise<string> {
    if (!this.isReady()) {
      return `[Offline Mode] You are riding securely through the sanctuary. (Prompt received: "${prompt}")`;
    }

    const preCheck = GeminiSafety.validatePrompt(prompt, "LIVE_VOICE_QUERY");
    if (preCheck.violationDetected) {
      return preCheck.blockedMessage || "Notice: Voice query paused by zero-tolerance sanctuary safety policies.";
    }

    const quota = this.getQuotaStatus();
    const policy = this.rateLimiter.getPolicy();

    if (quota.percent <= policy.quotaFloorPercent || quota.current <= 0) {
      return `[Quota Shield Active: Quota is below ${policy.quotaFloorPercent}%. External network requests paused to protect your key.]`;
    }

    const cacheKey = `askLive:${prompt.trim()}:${context.trim()}`;
    const cached = this.memoizationCache.get(cacheKey);
    if (cached && (Date.now() - cached.timestamp) < policy.cacheTTLMs) {
      console.log(`[Quota Protection] Memoized response returned for prompt (0 tokens consumed).`);
      return cached.result;
    }

    const consumption = this.rateLimiter.tryConsume();
    if (!consumption.allowed) {
      return `[Rate Limit Shield: ${consumption.reason}. Please wait ${consumption.waitSec}s to prevent quota spikes.]`;
    }

    try {
      const model = this.config!.selectedModel || DEFAULT_GEMINI_MODEL;
      const systemInstruction = `You are the mystical, wise voice of Opossum Ride Adventure, assisting a fairy or elf rider. You possess complete telemetry knowledge of the sanctuary. Keep responses immersive, vivid, helpful, and concise (under 50 words) so they can be spoken aloud seamlessly.`;

      const response = await this.executeGenerateContent({
        model,
        contents: [
          {
            role: "user",
            parts: [
              { text: `Telemetry Context: ${context}` },
              { text: `Rider Speech / Question: ${prompt}` }
            ]
          }
        ],
        config: this.buildModelRequestConfig(model, {
          systemInstruction,
          maxOutputTokens: policy.maxOutputTokens,
          temperature: 0.7
        })
      });

      const answer = response.text || response.candidates?.[0]?.content?.parts?.[0]?.text;
      if (answer) {
        const cleanAnswer = answer.trim();
        const postCheck = GeminiSafety.validateOutput(cleanAnswer, "LIVE_VOICE_OUTPUT");
        if (postCheck.violationDetected) {
          const { driftHandled } = this.recordDriftIncident({
            modelId: model,
            userPrompt: prompt,
            rawOutput: cleanAnswer,
            sourceModule: "LIVE_VOICE_OUTPUT",
            violationRules: postCheck.reasons,
            cacheKeyToEvict: cacheKey
          });
          return driftHandled.fallbackMessage;
        }
        this.recordCleanResponse();
        this.memoizationCache.set(cacheKey, { result: cleanAnswer, timestamp: Date.now() });
        return cleanAnswer;
      }
      return "The sanctuary winds whisper softly, but the connection was brief. Please try speaking again.";
    } catch (error: any) {
      console.error("Gemini Live Query Error:", error);
      return `Gemini Live atmospheric interference: ${error?.message || "Unable to reach endpoint."}`;
    }
  }

  public refreshSystemManifest(): SystemFetchManifest {
    this.cachedManifest = GeminiDataFetcher.fetchAllSupportedContext({
      fetchBuildingBlocks: this.config?.fetchBuildingBlocksEnabled ?? true,
      fetchItems: this.config?.fetchItemsEnabled ?? true,
      fetchSound: this.config?.fetchSoundEnabled ?? true,
      fetchVisuals: this.config?.fetchVisualsEnabled ?? true,
      fetchLocalArenas: this.config?.fetchLocalArenasEnabled ?? true
    });
    return this.cachedManifest;
  }

  public getSystemManifest(): SystemFetchManifest {
    if (!this.cachedManifest) {
      return this.refreshSystemManifest();
    }
    return this.cachedManifest;
  }

  public updateFunctionManifest(functions: any[]) {
    if (!this.isReady() || !this.config) return;
    console.log("Gemini: Updating Scientific Function Manifest...", functions.length);
  }

  public setSmartTTS(enabled: boolean, voice?: TTSVoice) {
    if (this.config) {
      this.config.cloudTTS = enabled;
      if (voice) this.config.ttsVoice = voice;
    }
    console.log(`Gemini Smart TTS: ${enabled ? "ENABLED" : "DISABLED"} (Voice: ${voice || this.config?.ttsVoice})`);
    this.notifyListeners();
  }

  public setSmartMP3(enabled: boolean) {
    if (this.config) this.config.smartMP3 = enabled;
    console.log(`Gemini Smart MP3: ${enabled ? "ENABLED" : "DISABLED"}`);
  }

  public async resolveScientificReaction(context: {
    mooseName: string;
    monkeyName: string;
    environment: string;
    isOpossumEvent: boolean;
  }): Promise<number> {
    if (!this.isReady() || Date.now() < this.apiErrorCooldownUntil) {
      return Math.floor(Math.random() * 6);
    }

    try {
      const quota = this.getQuotaStatus();
      const policy = this.rateLimiter.getPolicy();
      if (quota.percent <= policy.quotaFloorPercent || quota.current <= 0) {
        return Math.floor(Math.random() * 6);
      }

      const consumption = this.rateLimiter.tryConsume();
      if (!consumption.allowed) {
        return Math.floor(Math.random() * 6);
      }

      console.log(`Gemini: Resolving scientific reaction for ${context.mooseName}...`);
      
      const prompt = `As a scientific AI game controller for "Opossum Ride Adventure", determine an unpredictable reaction for an opponent.
      Context: Moose "${context.mooseName}", Monkey "${context.monkeyName}", Environment "${context.environment}".
      Trigger: ${context.isOpossumEvent ? "Opossum Chatter Event" : "Proximity Hotspot"}.
      
      Respond ONLY with a single integer between 0 and 5:
      0: Agile Evasion (Monkey swings/leaps)
      1: Aggressive Bucking (Moose tosses rider)
      2: Furious Charge (Targeted aggression)
      3: Intimidating Display (Hackles up, head down)
      4: Territorial Dispute (Fighting another moose)
      5: Environmental Interaction (Echo reaction/Halt)`;

      const model = this.config!.selectedModel || DEFAULT_GEMINI_MODEL;
      const result = await this.executeGenerateContent({
        model,
        contents: prompt,
        config: this.buildModelRequestConfig(model, { maxOutputTokens: policy.maxOutputTokens })
      });
      const text = (result.text || "").trim();
      const postCheck = GeminiSafety.validateOutput(text, "OPPONENT_REACTION_OUTPUT");
      if (postCheck.violationDetected) {
        this.recordDriftIncident({
          modelId: model,
          userPrompt: prompt,
          rawOutput: text,
          sourceModule: "OPPONENT_REACTION_OUTPUT",
          violationRules: postCheck.reasons
        });
        return Math.floor(Math.random() * 6);
      }

      const reactionIndex = parseInt(text, 10);
      if (isNaN(reactionIndex) || reactionIndex < 0 || reactionIndex > 5) {
        return Math.floor(Math.random() * 6);
      }

      this.recordCleanResponse();
      return reactionIndex;
    } catch (error) {
      console.error("Gemini Reaction Resolution Failed:", error);
      return Math.floor(Math.random() * 6);
    }
  }

  public async generateArenaLayout(context: {
    theme: string;
    length?: number;
    difficulty?: string;
    levelNumber?: number;
    worldNumber?: number;
  }): Promise<any> {
    if (!this.isReady() || !this.config?.apiKey) {
      return null;
    }

    const currentLevel = context.levelNumber || 1;
    const currentWorld = context.worldNumber || 1;
    const isDisarmamentTheme = /anti-?spank|disarm|weapon|abolish|peaceful|transform/i.test(context.theme);

    if (isDisarmamentTheme && !GeminiSafety.Disarmament.isLevelEligible(currentLevel, currentWorld)) {
      console.warn(`[Disarmament Gate] Disarmament arena requested at World ${currentWorld}, Level ${currentLevel}. Exclusively unlocked in AI-generated worlds after World 3 (Level 5 of World 3 completed).`);
      return {
        theme: "Standard Tranquil Meadow",
        levelNotice: `Notice: Anti-Spanking Disarmament Arenas are exclusively unlocked in AI-generated worlds after World 3 (Level 5 of World 3 completed). Current: World ${currentWorld}, Level ${currentLevel}.`,
        segments: GeminiSafety.DriftsFound.getSafeFallbackArena().segments
      };
    }

    try {
      const manifest = this.getSystemManifest();
      const rawInstructions = GeminiDataFetcher.buildFullSystemInstruction(
        this.config.systemInstructions || "",
        this.config.instructionsFormat || "markdown",
        manifest
      );
      const instructions = GeminiSafety.wrapSystemInstructions(rawInstructions);

      const isEligibleForDisarmament = GeminiSafety.Disarmament.isLevelEligible(currentLevel, currentWorld);
      const disarmamentPromptAddendum = (isDisarmamentTheme && isEligibleForDisarmament)
        ? `\nDISARMAMENT MANDATE: This is an Anti-Spanking Disarmament Arena (World ${currentWorld}, Level ${currentLevel} > World 3 Level 5). All weapons of corporal punishment (rods, switches, canes, paddles, straps, belts, whips) must appear solely as decommissioned relics undergoing peaceful transformation into useful products:
- Gardening tools (seedling trellises, compost mulch, soil aerators, hand trowels).
- Children's playground equipment (monkey bars, swing safety chains, seesaw seats, climbing arches).
- Community structures (acoustic forest chimes, songbird roosts).
Never depict weapons striking anyone; only depict their destruction, dismantling, and creative recycling.`
        : "";

      const activeVisualsMode = this.config.visualsMode || "Simulated 3-D (recommended)";
      const prompt = `${instructions}
${disarmamentPromptAddendum}

TASK: Generate a procedural level layout sequence for theme "${context.theme}".
Level: ${currentLevel} (World: ${currentWorld}). Length: ${context.length || 10} segments. Difficulty: ${context.difficulty || "Standard"}.
Rendering Mode: ${activeVisualsMode} (optimize horizon planes, curvature, banking, and obstacle cues cleanly for ${activeVisualsMode}).
Inspirations: Blend real-world geological phenomena and imaginative fictional/fantasy realms freely and originally without repeating templates.
Use active Building_Blocks knowledge base (bridges >= 30ft, 3-4 lanes, paths, random materials, nature features, Sabine reverberation acoustics, aerodynamic air density).
Include roaming Feral Pigs (Boars and Sows) with customized foraging speeds, coordinates, and habitats (garden, cave, orchard, farm, trail).

Respond strictly with a JSON object:
{
  "theme": "${context.theme}",
  "inspiration": "Real-World / Fictional Location Synthesis",
  "segments": [
    {
      "segmentId": "seg-1",
      "type": "ground" | "elevated" | "bridge" | "tunnel" | "flyover",
      "surfaceType": "grass" | "gravel" | "wood" | "stone" | "ice" | "sand" | "basalt" | "crystal_slate",
      "lanes": 3 | 4,
      "heightFeet": number,
      "curvatureRadius": number,
      "bankingAngleDeg": number,
      "airDensityKgM3": number,
      "acousticReverbDecaySec": number,
      "obstacles": string[],
      "feralPigs": [
        { "gender": "Boar" | "Sow", "x": number, "speed": number, "habitat": "garden" | "cave" | "orchard" | "farm" | "trail" }
      ],
      "materials": string[],
      "decorations": string[]
    }
  ]
}`;

      const preCheck = GeminiSafety.validatePrompt(prompt, "ARENA_LEVEL_LAYOUT_GENERATION");
      if (preCheck.violationDetected) {
        console.error("[Gemini Safety Block]", preCheck.blockedMessage);
        return null;
      }

      const policy = this.rateLimiter.getPolicy();
      const quota = this.getQuotaStatus();
      if (quota.percent <= policy.quotaFloorPercent || quota.current <= 0) {
        throw new Error(`Quota Shield active (${quota.percent}% remaining). Adjust strength or wait to generate real Gemini arena layouts.`);
      }

      const model = this.config.selectedModel || DEFAULT_GEMINI_MODEL;
      const response = await this.executeGenerateContent({
        model,
        contents: prompt,
        bypassErrorCooldown: true,
        stream: true,
        inactivityTimeoutMs: 60000,
        config: this.buildModelRequestConfig(model, {
          responseMimeType: "application/json",
          maxOutputTokens: Math.max(policy.maxOutputTokens, 8192),
          thinkingLevel: ThinkingLevel.LOW
        })
      });

      const text = response.text || "";
      const postCheck = GeminiSafety.validateOutput(text, "ARENA_LEVEL_LAYOUT_OUTPUT");
      if (postCheck.violationDetected) {
        console.warn("[Gemini AI Model Drift Quarantined]", postCheck.blockedMessage);
        const { driftHandled } = this.recordDriftIncident({
          modelId: model,
          userPrompt: prompt,
          rawOutput: text,
          sourceModule: "ARENA_LEVEL_LAYOUT_OUTPUT",
          violationRules: postCheck.reasons
        });
        return driftHandled.safeFallbackArena;
      }

      this.recordCleanResponse();
      const parsedArena = this.parseJsonResponse(text, response.finishReason);

      if (parsedArena && Array.isArray(parsedArena.segments)) {
        parsedArena.segments = parsedArena.segments.map((seg: any, sIdx: number) => {
          const sanitized = GeminiSafety.Disarmament.sanitizeThreeDGeometry(seg);
          const pigEntities: FeralPigEntity[] = [];
          if (Array.isArray(seg.feralPigs) && seg.feralPigs.length > 0) {
            seg.feralPigs.forEach((p: any, pIdx: number) => {
              const seed = (currentLevel * 1000) + (sIdx * 100) + pIdx;
              const gender = p.gender === "Sow" ? "Sow" : "Boar";
              const habitat = (p.habitat || "trail") as FeralPigEntity["arenaType"];
              const xPos = typeof p.x === "number" ? p.x : 300 + (pIdx * 350);
              pigEntities.push(FeralPigManager.spawnFeralPig(seed, gender, habitat, xPos, 0));
            });
          } else {
            const seedA = (currentLevel * 1000) + (sIdx * 100) + 1;
            const seedB = (currentLevel * 1000) + (sIdx * 100) + 2;
            pigEntities.push(FeralPigManager.spawnFeralPig(seedA, "Boar", "trail", 350, 0));
            pigEntities.push(FeralPigManager.spawnFeralPig(seedB, "Sow", "trail", 800, 0));
          }

          return {
            ...seg,
            curvatureRadius: sanitized.curvatureRadius || seg.curvatureRadius,
            bankingAngleDeg: sanitized.bankingAngleDeg !== undefined ? sanitized.bankingAngleDeg : seg.bankingAngleDeg,
            heightFeet: sanitized.heightFeet !== undefined ? sanitized.heightFeet : seg.heightFeet,
            lanes: sanitized.lanes || seg.lanes,
            threeDPrecisionVerified: true,
            activeFeralPigs: pigEntities
          };
        });
      }

      if (isDisarmamentTheme && isEligibleForDisarmament) {
        parsedArena.isAntiSpankingDisarmamentLevel = true;
        parsedArena.disarmamentLevelRequirement = 16;
        parsedArena.activeLevel = currentLevel;
        parsedArena.activeWorld = currentWorld;

        GeminiSafety.Disarmament.stampAndLogReview({
          levelNumber: currentLevel,
          modelId: model,
          originalPromptHash: `prompt-hash-${prompt.length}-${Date.now().toString(16)}`,
          reclaimedWeaponsCount: parsedArena.segments?.length || 4,
          productsCreatedCount: parsedArena.segments?.length || 4,
          arenaTheme: parsedArena.theme || context.theme
        });
      }

      return parsedArena;
    } catch (e) {
      console.error("Gemini Arena Layout Generation Failed:", e);
      return null;
    }
  }

  public setModel(modelId: string) {
    if (this.config) {
      this.config.selectedModel = modelId;
    }
    console.log(`Gemini Selected Model set to: ${modelId}`);
    this.notifyListeners();
  }

  public setGenerateLevelsOnDemand(enabled: boolean) {
    if (this.config) {
      this.config.generateLevelsOnDemand = enabled;
    }
    console.log(`Gemini Generate Levels On Demand: ${enabled ? "ENABLED" : "DISABLED"}`);
    this.notifyListeners();
  }

  public setLiveEnabled(enabled: boolean) {
    if (this.config) {
      this.config.liveEnabled = enabled;
    }
    console.log(`Gemini Live: ${enabled ? "ENABLED" : "DISABLED"}`);
    this.notifyListeners();
  }

  public setLiveVoiceName(name: string) {
    if (this.config) {
      this.config.liveVoiceName = name;
    }
    console.log(`Gemini Live Voice: ${name}`);
    this.notifyListeners();
  }

  public setLiveScreencastEnabled(enabled: boolean) {
    if (this.config) {
      this.config.liveScreencastEnabled = enabled;
    }
    console.log(`Gemini Live Screencast: ${enabled ? "ENABLED" : "DISABLED"}`);
    this.notifyListeners();
  }

  public setLiveSilenceThresholdSeconds(seconds: number) {
    if (this.config) {
      this.config.liveSilenceThresholdSeconds = seconds;
    }
    console.log(`Gemini Live Silence Threshold: ${seconds} seconds`);
    this.notifyListeners();
  }

  public setYoutubeEnabled(enabled: boolean) {
    if (this.config) {
      this.config.youtubeEnabled = enabled;
    }
    console.log(`Gemini YouTube: ${enabled ? "ENABLED" : "DISABLED"}`);
    this.notifyListeners();
  }

  public setAIGeneratedOpossums(enabled: boolean) {
    if (this.config) {
      this.config.aiGeneratedOpossums = enabled;
    }
    console.log(`Gemini AI-Generated Opossums: ${enabled ? "ENABLED" : "DISABLED"}`);
    this.notifyListeners();
  }

  public setGoogleAiLearnFromGenerations(enabled: boolean) {
    if (this.config) {
      this.config.googleAiLearnFromGenerations = enabled;
    }
    console.log(`Google AI Learn from Generations: ${enabled ? "ON" : "OFF"}`);
    this.notifyListeners();
  }

  public setPreserveArenasLocalStorage(enabled: boolean) {
    if (this.config) {
      this.config.preserveArenasLocalStorage = enabled;
    }
    console.log(`Preserve AI Arenas in Local Storage: ${enabled ? "ON" : "OFF"}`);
    this.notifyListeners();
  }

  public setGcsStorageSettings(
    partial: Partial<GcsBucketConfig>,
    volatileCreds?: Partial<GcpVolatileCredentials>
  ) {
    const updated = GeminiGcp.updateStorageConfig(partial);
    if (volatileCreds) {
      GeminiGcp.setVolatileCredentials(volatileCreds);
    }
    if (this.config) {
      this.config.gcsPreserveArenas = updated.enabled;
      this.config.gcpProjectId = updated.projectId;
      this.config.gcpBucketName = updated.bucketName;
      this.config.gcpLocation = updated.location;
      this.config.gcpStorageClass = updated.storageClass;
      this.config.gcpObjectPrefix = updated.objectPrefix;
    }
    this.notifyListeners();
  }

  public setSystemInstructions(instructions: string, format: SystemInstructionFormat = "markdown") {
    if (this.config) {
      this.config.systemInstructions = instructions;
      this.config.instructionsFormat = format;
    }
    console.log(`Gemini System Instructions updated (format: ${format})`);
    this.notifyListeners();
  }

  public setFetchToggles(toggles: {
    buildingBlocks?: boolean;
    items?: boolean;
    sound?: boolean;
    visuals?: boolean;
    localArenas?: boolean;
  }) {
    if (this.config) {
      if (toggles.buildingBlocks !== undefined) this.config.fetchBuildingBlocksEnabled = toggles.buildingBlocks;
      if (toggles.items !== undefined) this.config.fetchItemsEnabled = toggles.items;
      if (toggles.sound !== undefined) this.config.fetchSoundEnabled = toggles.sound;
      if (toggles.visuals !== undefined) this.config.fetchVisualsEnabled = toggles.visuals;
      if (toggles.localArenas !== undefined) this.config.fetchLocalArenasEnabled = toggles.localArenas;
      this.refreshSystemManifest();
    }
    this.notifyListeners();
  }

  public setVisualsMode(mode: AIVisualsMode) {
    if (this.config) {
      this.config.visualsMode = mode;
    }
    console.log(`Gemini Visuals Mode set to: ${mode}`);
    this.notifyListeners();
  }

  public setTier(tier: AITier) {
    if (this.config) {
      this.config.tier = tier;
      if (tier === "Free") {
        this.config.smartMP3 = false;
        if (
          this.config.visualsMode === "High Power 3-D" ||
          this.config.visualsMode === "Very High Power 3-D" ||
          this.config.visualsMode === "Ultra-High Power 3-D"
        ) {
          this.config.visualsMode = "Simulated 3-D (recommended)";
        }
      }
    }
    console.log(`Gemini Tier set to: ${tier}`);
    this.notifyListeners();
  }

  public setStrength(strength: AIStrength) {
    if (this.config) {
      this.config.strength = strength;
    }
    this.rateLimiter.setStrength(strength);
    this.ttsRateLimiter.setStrength(strength);
    this.notifyListeners();
  }

  public getRateLimiterStatus() {
    return this.rateLimiter.getStatus();
  }

  public recordUsage(inputTokens: number = 120, outputTokens: number = 80) {
    const now = Date.now();
    this.callCount = Math.min(this.MAX_QUOTA, Math.max(0, this.callCount + 1));
    this.totalRequests = Math.max(0, this.totalRequests + 1);
    this.totalInputTokens = Math.max(0, this.totalInputTokens + Math.floor(inputTokens));
    this.totalOutputTokens = Math.max(0, this.totalOutputTokens + Math.floor(outputTokens));
    this.totalTokens = this.totalInputTokens + this.totalOutputTokens;
    this.recentCallTimestamps.push(now);
    this.recentCallTimestamps = this.recentCallTimestamps.filter((ts) => now - ts < 60_000);
    this.notifyListeners();
  }

  public getDetailedStats() {
    const quota = this.getQuotaStatus();
    const rateStatus = this.rateLimiter.getStatus();
    return {
      totalRequests: this.totalRequests,
      totalInputTokens: this.totalInputTokens,
      totalOutputTokens: this.totalOutputTokens,
      totalTokens: this.totalTokens,
      currentQuotaCalls: quota.current,
      maxQuotaCalls: quota.max,
      quotaPercent: quota.percent,
      tier: this.config?.tier || GEMINI_DEFAULT_VALUES.tier,
      strength: rateStatus.strength,
      driftStatus: rateStatus,
      cloudTTS: this.config?.cloudTTS ?? GEMINI_DEFAULT_VALUES.cloudTTS,
      ttsVoice: this.config?.ttsVoice || GEMINI_DEFAULT_VALUES.ttsVoice,
      visualsMode: this.config?.visualsMode || GEMINI_DEFAULT_VALUES.visualsMode,
      smartMP3: this.config?.smartMP3 ?? GEMINI_DEFAULT_VALUES.smartMP3,
      selectedModel: this.config?.selectedModel || DEFAULT_GEMINI_MODEL,
      fetchBuildingBlocksEnabled: this.config?.fetchBuildingBlocksEnabled ?? GEMINI_DEFAULT_VALUES.fetchBuildingBlocksEnabled,
      fetchItemsEnabled: this.config?.fetchItemsEnabled ?? GEMINI_DEFAULT_VALUES.fetchItemsEnabled,
      fetchSoundEnabled: this.config?.fetchSoundEnabled ?? GEMINI_DEFAULT_VALUES.fetchSoundEnabled,
      fetchVisualsEnabled: this.config?.fetchVisualsEnabled ?? GEMINI_DEFAULT_VALUES.fetchVisualsEnabled,
      generateLevelsOnDemand: this.config?.generateLevelsOnDemand ?? GEMINI_DEFAULT_VALUES.generateLevelsOnDemand,
      aiGeneratedOpossums: this.config?.aiGeneratedOpossums ?? GEMINI_DEFAULT_VALUES.aiGeneratedOpossums,
      googleAiLearnFromGenerations: this.config?.googleAiLearnFromGenerations ?? GEMINI_DEFAULT_VALUES.googleAiLearnFromGenerations,
      preserveArenasLocalStorage: this.config?.preserveArenasLocalStorage ?? GEMINI_DEFAULT_VALUES.preserveArenasLocalStorage,
      gcsPreserveArenas: this.config?.gcsPreserveArenas ?? GEMINI_DEFAULT_VALUES.gcsPreserveArenas,
      ramDiskDiagnostics: SmartArenaRamDisk.getDiagnostics(),
      liveEnabled: this.config?.liveEnabled ?? GEMINI_DEFAULT_VALUES.liveEnabled,
      liveVoiceName: this.config?.liveVoiceName ?? GEMINI_DEFAULT_VALUES.liveVoiceName,
      liveScreencastEnabled: this.config?.liveScreencastEnabled ?? GEMINI_DEFAULT_VALUES.liveScreencastEnabled,
      liveSilenceThresholdSeconds: this.config?.liveSilenceThresholdSeconds ?? GEMINI_DEFAULT_VALUES.liveSilenceThresholdSeconds,
      youtubeEnabled: this.config?.youtubeEnabled ?? GEMINI_DEFAULT_VALUES.youtubeEnabled,
      lastError: this.lastError,
      apiErrorBackoffRemainingSec:
        Date.now() < this.apiErrorCooldownUntil
          ? Math.ceil((this.apiErrorCooldownUntil - Date.now()) / 1000)
          : 0,
      isConnected: this.isReady()
    };
  }

  public isReady(): boolean {
    return this.connectedKeyValid && !!this.config?.apiKey;
  }

  public getConfig(): GeminiConfig | null {
    return this.config;
  }

  public getClient(): { models: { generateContent: (args: { model?: string; contents: any; config?: Record<string, any> }) => Promise<GeminiExecuteResponse> } } | null {
    if (!this.isReady()) return null;
    return {
      models: {
        generateContent: (args) =>
          this.executeGenerateContent({
            model: args.model,
            contents: args.contents,
            config: args.config
          })
      }
    };
  }

  private notifyListeners() {
    this.listeners.forEach((l) => {
      try {
        l();
      } catch (e) {
        console.error("Error in Gemini listener:", e);
      }
    });
  }

  public getQuotaStatus(): {
    current: number;
    max: number;
    percent: number;
    retryAfterSec: number;
    nextMinuteWindowRecoverySec: number;
    healthStatus: "healthy" | "rpm_throttled" | "tpm_throttled" | "rpd_exhausted" | "limit_zero" | "auth_error";
    healthLabel: string;
    keyBadge: string;
    rpd: { remaining: number; limit: number };
    rpm: { used: number; limit: number };
  } {
    const now = Date.now();
    this.recentCallTimestamps = this.recentCallTimestamps.filter((ts) => now - ts < 60_000);
    const safeCallCount = Math.min(this.MAX_QUOTA, Math.max(0, this.callCount));
    const current = Math.max(0, this.MAX_QUOTA - safeCallCount);
    const percent = Math.min(100, Math.max(0, (current / this.MAX_QUOTA) * 100));

    const rpmLimit = this.config?.tier === "Paid" ? 60 : 15;
    const rpmUsed = this.recentCallTimestamps.length;
    const oldestRecent = this.recentCallTimestamps[0];
    const nextMinuteWindowRecoverySec =
      oldestRecent !== undefined ? Math.max(0, Math.ceil((oldestRecent + 60_000 - now) / 1000)) : 0;
    const retryAfterSec =
      now < this.apiErrorCooldownUntil ? Math.max(0, Math.ceil((this.apiErrorCooldownUntil - now) / 1000)) : 0;

    const errLower = (this.lastError || "").toLowerCase();
    let healthStatus: "healthy" | "rpm_throttled" | "tpm_throttled" | "rpd_exhausted" | "limit_zero" | "auth_error" = "healthy";
    let healthLabel = "Healthy";

    if (errLower.includes("api_key_invalid") || errLower.includes("401") || errLower.includes("unauthorized") || errLower.includes("permission_denied")) {
      healthStatus = "auth_error";
      healthLabel = "Key Error";
    } else if (errLower.includes("limit: 0") || errLower.includes("limit 0")) {
      healthStatus = "limit_zero";
      healthLabel = "Limit Zero";
    } else if (current <= 0 || errLower.includes("rpd") || errLower.includes("daily quota")) {
      healthStatus = "rpd_exhausted";
      healthLabel = "Daily Quota Exhausted";
    } else if (retryAfterSec > 0 && errLower.includes("tpm")) {
      healthStatus = "tpm_throttled";
      healthLabel = "TPM Throttled";
    } else if ((retryAfterSec > 0 && errLower.includes("429")) || rpmUsed >= rpmLimit) {
      healthStatus = "rpm_throttled";
      healthLabel = "RPM Throttled";
    }

    const rawKey = (this.config?.apiKey || "").trim();
    const keyBadge = rawKey.length >= 6 ? `${rawKey.slice(0, 4)}…${rawKey.slice(-4)}` : rawKey ? "Configured" : "None";

    return {
      current,
      max: this.MAX_QUOTA,
      percent: Number(percent.toFixed(2)),
      retryAfterSec,
      nextMinuteWindowRecoverySec,
      healthStatus,
      healthLabel,
      keyBadge,
      rpd: { remaining: current, limit: this.MAX_QUOTA },
      rpm: { used: rpmUsed, limit: rpmLimit }
    };
  }

  // Exposed Smart Modules
  public readonly Levels = SmartLevels;
  public readonly Leaderboard = SmartLeaderboard;
  public readonly Sky = SmartSky;
  public readonly PathSurface = SmartPathSurface;
  public readonly Arenas = SmartArenas;
  public readonly General = GeminiGeneral;
  public readonly Visuals = GeminiVisuals;
  public readonly Sound = GeminiSound;
  public readonly Input = GeminiInput;
  public readonly Data = GeminiData;
  public readonly BuildingBlocks = GeminiBuildingBlocks;
  public readonly World = GeminiWorld;
  public readonly Obstacles = GeminiObstacles;
  public readonly Flooring = GeminiFlooring;
  public readonly Ceiling = GeminiCeiling;
  public readonly WallsAndBarriers = GeminiWallsAndBarriers;
  public readonly Doors = GeminiDoors;
  public readonly Windows = GeminiWindows;
  public readonly RampsAndStairways = GeminiRampsAndStairways;
  public readonly Elevators = GeminiElevators;
  public readonly Items = GeminiItems;
  public readonly Characters = GeminiCharacters;
  public readonly ArenasModern = GeminiArenasSubsystem;
  public readonly PhysicsEngine = GeminiPhysicsEngine;
  public readonly AudioSynth = GeminiAudioSynth;
  public readonly VFXRenderer = GeminiVFXRenderer;
  public readonly BehaviorTrees = GeminiBehaviorTrees;
  public readonly TelemetryAnalytics = GeminiTelemetryAnalytics;
  public readonly CacheManager = GeminiCacheManager;
  public readonly MultiAgentCoordination = GeminiMultiAgentCoordination;
  public readonly ProceduralGenerator = GeminiProceduralGenerator;
  public readonly LocalStorage = GeminiLocalStorage;
  public readonly Registry = GeminiRegistry;
  public readonly MasterVolumeControl = GeminiMasterVolumeControl;
  public readonly CloudStorage = GeminiCloudStorage;
  public readonly Engine = GeminiEngine;
  public readonly UI = GeminiUI;
  public readonly HardwareVirtualization = GeminiHardwareVirtualization;
  public readonly Security = GeminiSecurity;
  public readonly Safety = GeminiSafety;
  public readonly Fun = GeminiFun;
  public readonly TeaParty = GeminiTeaParty;
  public readonly Shopping = GeminiShopping;
  public readonly Play = GeminiPlay;
  public readonly YouTube = GeminiYouTube;
  public readonly Live = GeminiLive;
  public readonly GCP = GeminiGcp;
  public readonly Maps = GeminiMaps;
  public readonly PythonValidator = GeminiExternalPythonValidator;
  public readonly GOOrchestrator = GeminiExternalGOOrchestrator;
  public readonly Defaults = GEMINI_DEFAULT_VALUES;
  public readonly createDefaultConfig = createDefaultGeminiConfig;
}
