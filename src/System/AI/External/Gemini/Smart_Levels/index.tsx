/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FeralPigManager, FeralPigEntity } from "../../../../../Characters/Pigs/Feral";

export interface SmartLevelConfig {
  id: number;
  name: string;
  placeId: string;
  theme: string;
  surfaceType: string;
  gravity: number;
  windSpeed: number;
  mooseDensity: number;
  monkeyAggression: number;
  feralPigDensity?: number;
  feralPigs?: FeralPigEntity[];
  longDescription?: string;
  visuals: {
    fogDensity: number;
    skyColor: string;
    horizonColor?: string;
    scenery?: string[];
    ambientLight: number;
    isGeminiSky?: boolean;
    timeOfDayLabel?: "Dawn" | "Midday" | "Golden Hour" | "Dusk" | "Midnight Aurora" | "Starlight";
    rayleighFactor?: number;
    celestialBodies?: string[];
    cloudDensity?: number;
  };
}

/**
 * Gemini-powered Smart Level Generation.
 * Dynamically constructs challenging environments while preserving crafted starting areas.
 */
export class SmartLevels {
  private static readonly CRAFTED_START_ID = 0; // Level 0 is the selection/start phase
  private static usedNames: string[] = [];

  public static async generateNextLevel(previousLevel: SmartLevelConfig): Promise<SmartLevelConfig> {
    const { GeminiSystem, DEFAULT_GEMINI_MODEL, GeminiSafety, ThinkingLevel } = await import("../index");
    const nextId = previousLevel.id + 1;

    // Level 0 is the character selection area - it must ALWAYS lead to the first gameplay level
    // which is also a "crafted" starting area (Level 1).
    if (previousLevel.id === 0) {
      return this.getCraftedStartingLevel(1);
    }

    const config = GeminiSystem.getConfig();
    const onDemandEnabled = config?.generateLevelsOnDemand ?? true;

    // Local procedural generator is strictly reserved for Offline Mode or when on-demand AI generation is toggled OFF
    if (!GeminiSystem.isReady() || !onDemandEnabled) {
      return this.generateOfflineProceduralLevel(nextId);
    }

    if (config?.googleAiLearnFromGenerations === false) {
      throw new Error(
        "Google AI Learn from AI Generations is OFF. Enable Google AI Learning (ON) in Insert AI so level generation works properly."
      );
    }

    const rateStatus = GeminiSystem.getRateLimiterStatus();
    if (rateStatus.isDriftLockoutActive) {
      throw new Error(`Safety drift quarantine active (${rateStatus.driftLockoutRemainingSec}s remaining).`);
    }

    const backoffSec = GeminiSystem.getDetailedStats().apiErrorBackoffRemainingSec;
    if (backoffSec > 0) {
      throw new Error(`Gemini API cooldown active (${backoffSec}s remaining).`);
    }

    const activeVisualsMode = config?.visualsMode || "Simulated 3-D (recommended)";
    const selectedModel = config?.selectedModel || DEFAULT_GEMINI_MODEL;

    const prompt = `As an ultra-scientific procedural level generator for "Opossum Ride Adventure", synthesize a scientifically rigorous NEW level based on the previous context.
      Current Context: Level ${previousLevel.id} (${previousLevel.name}) at ${previousLevel.placeId}.
      Active Rendering Mode: ${activeVisualsMode}.
      Recently Used Names (FORBIDDEN): ${this.usedNames.join(", ") || "None"}.
      
      Scientific Requirements:
      - The new level must increase in difficulty and feature authentic mathematical/geological biomechanics.
      - Optimize geometry cues, fog density, and horizon colors for ${activeVisualsMode}.
      - "placeId": A unique descriptive place identifier (e.g. "ai_gen_crystalline_cavern", "ai_gen_basalt_ridge", "ai_gen_sequoia_canopy").
      - "theme": An evocative scientific/atmospheric descriptor (e.g., "Hyper-Resonant", "Aerodynamic", "Geothermal", "Sub-Alpine", "Piezoelectric", "Serene").
      - "surfaceType": Precise physical substrate (e.g., "vitreous basalt slabs with 0.72 friction coefficient", "interlocking quartz sheets", "compacted volcanic andesite tephra").
      - "longDescription": A concise 2-sentence ultra-scientific atmospheric narrative specifying geological strata, Sabine RT60 reverberation decay in seconds, Helmholtz baseline resonance in Hz, atmospheric pressure (kPa), air density (kg/m^3), and kinetic friction.
      - "feralPigDensity": Density between 0.1 and 0.8 of roaming feral boars and sows.
      
      Respond ONLY with a valid JSON object:
      {
        "name": "Unique Scientific Level Name",
        "placeId": "ai_gen_place_id",
        "theme": "ScientificAtmosphere",
        "surfaceType": "descriptive physical substrate with friction",
        "longDescription": "Concise 2-sentence scientific narrative grounded in geological acoustics, Sabine RT60 decay, Helmholtz resonance, and microclimate physics.",
        "gravity": 0.98,
        "windSpeed": 3.5,
        "mooseDensity": 0.5,
        "monkeyAggression": 0.4,
        "feralPigDensity": 0.4,
        "visuals": {
          "fogDensity": 0.03,
          "skyColor": "#3A5A8C",
          "horizonColor": "#B8D0EB",
          "scenery": ["type1", "type2"],
          "ambientLight": 0.85
        }
      }`;

    let lastErr: unknown = null;
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        const result = await GeminiSystem.executeGenerateContent({
          model: selectedModel,
          contents: prompt,
          bypassErrorCooldown: true,
          stream: true,
          inactivityTimeoutMs: 60000,
          config: GeminiSystem.buildModelRequestConfig(selectedModel, {
            responseMimeType: "application/json",
            maxOutputTokens: 6144,
            thinkingLevel: ThinkingLevel.LOW
          })
        });
        const rawText = result.text || "";
        const postCheck = GeminiSafety.validateOutput(rawText, "SMART_LEVELS_GENERATION");
        if (postCheck.violationDetected) {
          GeminiSystem.recordDriftIncident({
            modelId: selectedModel,
            userPrompt: prompt,
            rawOutput: rawText,
            sourceModule: "SMART_LEVELS_GENERATION",
            violationRules: postCheck.reasons
          });
          return this.generateOfflineProceduralLevel(nextId);
        }

        const parsed = GeminiSystem.parseJsonResponse(rawText, result.finishReason);
        if (!parsed || typeof parsed.name !== "string" || typeof parsed.placeId !== "string") {
          throw new Error("Incomplete level JSON returned by Gemini.");
        }

        GeminiSystem.recordCleanResponse();
        this.usedNames.push(parsed.name);
        if (this.usedNames.length > 20) this.usedNames.shift();

        const density = typeof parsed.feralPigDensity === "number" ? parsed.feralPigDensity : 0.4;
        const pigCount = Math.max(1, Math.round(density * 5));
        const spawnedPigs: FeralPigEntity[] = [];
        const arenaTypeMap: Record<string, FeralPigEntity["arenaType"]> = {
          garden: "garden",
          cave: "cave",
          forest: "orchard",
          plain: "trail",
          city: "farm",
          mountains: "trail",
          quarry: "cave",
          desert: "trail"
        };
        const pigArenaType = arenaTypeMap[parsed.placeId] || "trail";

        for (let i = 0; i < pigCount; i += 1) {
          const seed = nextId * 1000 + i * 37;
          const gender = i % 2 === 0 ? "Boar" : "Sow";
          const x = 300 + (i * 450);
          spawnedPigs.push(FeralPigManager.spawnFeralPig(seed, gender, pigArenaType, x, 0));
        }

        return {
          ...parsed,
          id: nextId,
          visuals: {
            ...(parsed.visuals || { fogDensity: 0.03, skyColor: "#3A5A8C", ambientLight: 0.85 }),
            isGeminiSky: true
          },
          feralPigDensity: density,
          feralPigs: spawnedPigs
        };
      } catch (error: any) {
        lastErr = error;
        const status = Number(error?.statusCode ?? error?.status ?? error?.httpStatus);
        if (status === 400 || status === 401 || status === 403 || status === 429) {
          break;
        }
        if (attempt < maxAttempts) {
          await new Promise((r) => setTimeout(r, 600 * attempt));
        }
      }
    }

    throw lastErr instanceof Error ? lastErr : new Error("Gemini Level synthesis failed.");
  }

  private static getCraftedStartingLevel(id: number): SmartLevelConfig {
    const spawnedPigs: FeralPigEntity[] = [
      FeralPigManager.spawnFeralPig(101, "Boar", "trail", 400, 0),
      FeralPigManager.spawnFeralPig(102, "Sow", "trail", 900, 0)
    ];

    return {
      id,
      name: "The First Ride",
      placeId: "plain",
      theme: "Serene",
      surfaceType: "lush switchgrass prairie",
      longDescription: "A tranquil open plain characterized by dense loam soil and lush switchgrass with an acoustic absorption coefficient alpha of 0.25. Atmospheric reverberation RT60 decay is measured at 0.45 seconds with calm laminar wind vectors.",
      gravity: 0.98,
      windSpeed: 2,
      mooseDensity: 0.3,
      monkeyAggression: 0.1,
      feralPigDensity: 0.3,
      feralPigs: spawnedPigs,
      visuals: {
        fogDensity: 0.02,
        skyColor: "#87CEEB",
        ambientLight: 1.0
      }
    };
  }

  private static generateOfflineProceduralLevel(id: number): SmartLevelConfig {
    const places = ["plain", "forest", "mountains", "cave"];
    const themes = ["Serene", "Mysterious", "Aggressive", "Gloomy"];
    const surfaces = ["soft prairie switchgrass", "damp aromatic sequoia mulch", "compacted granite scree slopes", "resonant limestone cavern floor"];
    const acoustics = [
      { rt60: 0.45, hz: 160 },
      { rt60: 0.85, hz: 110 },
      { rt60: 0.65, hz: 190 },
      { rt60: 2.80, hz: 55 }
    ];
    const placeIdx = id % places.length;
    const place = places[placeIdx];
    const surface = surfaces[placeIdx];
    const acoustic = acoustics[placeIdx];

    const spawnedPigs: FeralPigEntity[] = [
      FeralPigManager.spawnFeralPig(id * 53 + 1, "Boar", "trail", 500, 0),
      FeralPigManager.spawnFeralPig(id * 53 + 2, "Sow", "trail", 1100, 0)
    ];
    
    return {
      id,
      name: `Wild Frontier ${id}`,
      placeId: place,
      theme: themes[id % themes.length],
      surfaceType: surface,
      longDescription: `Geologically synthesized expanse featuring ${surface}. Sabine RT60 acoustic reverberation calculated at ${acoustic.rt60}s with a Helmholtz baseline resonance frequency of ${acoustic.hz}Hz and aerodynamic ambient pressure.`,
      gravity: 0.98 + (Math.random() * 0.2),
      windSpeed: Math.random() * 5,
      mooseDensity: 0.3 + (Math.random() * 0.4),
      monkeyAggression: 0.2 + (Math.random() * 0.5),
      feralPigDensity: 0.4,
      feralPigs: spawnedPigs,
      visuals: {
        fogDensity: 0.05,
        skyColor: "#87CEEB",
        ambientLight: 0.8
      }
    };
  }
}
