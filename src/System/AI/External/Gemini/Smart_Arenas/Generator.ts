/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FeralPigManager, FeralPigEntity } from "../../../../../Characters/Pigs/Feral";
import { BiomeType, GeminiEarth, GeminiMaps, GeminiStreetView, RealWorldArenaBlueprint } from "../Maps";
import { SmartArenaConfig, StoredArenaSummary, ArenaGenerationMeta } from "./Types";
import { SmartArenaOfflineGenerator } from "./Offline";
import { ArenaTemplateRegistry } from "./Templates";
import { buildPredictableArenaName } from "./Naming";
import { SmartArenaRamDisk } from "./RamDisk";
import { GeminiLocalArenaStore } from "./LocalArenaStoreBridge";
import { GeminiCloudStorageClient } from "../Cloud_Storage/Client";
import { GeminiGcp } from "../GCP";

const VALID_BIOMES: BiomeType[] = [
  "Boreal Forest",
  "Appalachian Woodland",
  "Alpine Ridge",
  "Subtropical Rainforest",
  "Redwood Coast",
  "Savannah Scrub",
  "Mountain Hollow",
  "Wetland Marsh"
];

export class SmartArenaAIgenerator {
  private static usedThemes: string[] = [];

  public static async listAllAvailableArenas(includeCloud: boolean = true): Promise<{
    arenas: StoredArenaSummary[];
    cloudSyncMessage: string | null;
  }> {
    const combined: StoredArenaSummary[] = [];
    const seenKeys = new Set<string>();

    // 1. Volatile low-RAM disk entries
    for (const item of SmartArenaRamDisk.listSummaries()) {
      const dedupeKey = `ram:${item.predictableName.toLowerCase()}`;
      if (!seenKeys.has(dedupeKey)) {
        seenKeys.add(dedupeKey);
        combined.push(item);
      }
    }

    // 2. Local Storage entries (always readable if previously saved, even when toggle is OFF)
    for (const item of GeminiLocalArenaStore.listSavedArenas()) {
      const dedupeKey = `local:${item.predictableName.toLowerCase()}`;
      if (!seenKeys.has(dedupeKey)) {
        seenKeys.add(dedupeKey);
        combined.push(item);
      }
    }

    // 3. Shared GCS Bucket entries (when GCS/GCP is enabled)
    let cloudSyncMessage: string | null = null;
    const gcsCfg = GeminiGcp.getStorageConfig();
    if (includeCloud && gcsCfg.enabled) {
      const cloudList = await GeminiCloudStorageClient.listSharedArenas();
      cloudSyncMessage = cloudList.sync.message;
      for (const item of cloudList.arenas) {
        const dedupeKey = `gcs:${item.predictableName.toLowerCase()}`;
        if (!seenKeys.has(dedupeKey)) {
          seenKeys.add(dedupeKey);
          combined.push(item);
        }
      }
    } else if (!gcsCfg.enabled) {
      cloudSyncMessage = "GCS Arena Preservation is currently OFF.";
    }

    combined.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return { arenas: combined, cloudSyncMessage };
  }

  public static async loadStoredArenaBySummary(summary: StoredArenaSummary): Promise<SmartArenaConfig | null> {
    if (summary.source === "ram_disk") {
      return SmartArenaRamDisk.get(summary.arenaId) || SmartArenaRamDisk.getByPredictableName(summary.predictableName);
    }
    if (summary.source === "local_storage") {
      const loaded =
        GeminiLocalArenaStore.loadArenaByPredictableName(summary.predictableName) ||
        GeminiLocalArenaStore.loadArena(summary.arenaId);
      if (loaded) {
        SmartArenaRamDisk.put(loaded);
      }
      return loaded;
    }
    if (summary.source === "gcs_bucket") {
      const loaded = summary.objectName
        ? await GeminiCloudStorageClient.loadArenaByObjectName(summary.objectName)
        : await GeminiCloudStorageClient.loadArenaById(summary.arenaId);
      if (loaded) {
        SmartArenaRamDisk.put(loaded);
      }
      return loaded;
    }
    return null;
  }

  public static async generateArena(
    arenaId: number,
    onProgress?: (percent: number, status: string, meta?: ArenaGenerationMeta) => void,
    options?: { forceRegenerate?: boolean }
  ): Promise<SmartArenaConfig> {
    const { GeminiSystem, DEFAULT_GEMINI_MODEL, GeminiSafety, ThinkingLevel } = await import("../index");
    const config = GeminiSystem.getConfig();
    const onDemandEnabled = config?.generateLevelsOnDemand ?? true;

    if (!GeminiSystem.isReady() || !onDemandEnabled) {
      onProgress?.(100, !onDemandEnabled ? "Offline Procedural Arena Initialized (AI Arenas OFF)" : "Offline Procedural Arena Initialized");
      return SmartArenaOfflineGenerator.generateOfflineProceduralArena(arenaId);
    }

    if (config?.googleAiLearnFromGenerations === false) {
      throw new Error(
        "Google AI Learn from AI Generations is OFF. Enable it (ON) in Insert AI so arena generation works properly."
      );
    }

    // Check low-RAM volatile disk, optional Local Storage, and optional GCS bucket before generating a duplicate
    if (!options?.forceRegenerate) {
      const ramHit = SmartArenaRamDisk.get(arenaId);
      if (ramHit) {
        onProgress?.(100, `Loaded ${ramHit.predictableName || ramHit.name} from Volatile RAM Disk`);
        return ramHit;
      }

      if (config?.preserveArenasLocalStorage) {
        const localHit = GeminiLocalArenaStore.loadArena(arenaId);
        if (localHit) {
          SmartArenaRamDisk.put(localHit);
          onProgress?.(100, `Loaded ${localHit.predictableName || localHit.name} from Local Storage`);
          return localHit;
        }
      }

      const gcsCfg = GeminiGcp.getStorageConfig();
      if (gcsCfg.enabled && (GeminiGcp.hasWriteCredentials() || gcsCfg.bucketName.trim())) {
        try {
          onProgress?.(20, `Checking gs://${gcsCfg.bucketName} for saved arena...`);
          const gcsHit = await GeminiCloudStorageClient.loadArenaById(arenaId, 3000);
          if (gcsHit) {
            SmartArenaRamDisk.put(gcsHit);
            onProgress?.(100, `Loaded ${gcsHit.predictableName || gcsHit.name} from GCS Bucket`);
            return gcsHit;
          }
        } catch {
          // Proceed seamlessly to Gemini generation if GCS bucket lookup is unavailable
        }
      }
    }

    const rateStatus = GeminiSystem.getRateLimiterStatus();
    if (rateStatus.isDriftLockoutActive) {
      throw new Error(`Safety drift quarantine active (${rateStatus.driftLockoutRemainingSec}s remaining). Active Gemini arena synthesis paused.`);
    }

    const backoffSec = GeminiSystem.getDetailedStats().apiErrorBackoffRemainingSec;
    if (backoffSec > 0) {
      throw new Error(`Gemini API cooldown active (${backoffSec}s remaining). Please retry shortly.`);
    }

    const activeVisualsMode = config?.visualsMode || "Simulated 3-D (recommended)";
    const selectedModel = config?.selectedModel || DEFAULT_GEMINI_MODEL;

    // Sample procedural baseline template & sky for accelerated, low-token generation
    const archetype = ArenaTemplateRegistry.sampleArchetype(arenaId);
    const skyTemplate = ArenaTemplateRegistry.sampleSky(arenaId);

    const buildStartedAt = Date.now();
    onProgress?.(
      18,
      `Connecting to ${selectedModel} (${activeVisualsMode} - ${archetype.category})...`,
      {
        phase: "connecting",
        elapsedMs: 0,
        charsReceived: 0,
        activeModel: selectedModel,
        attempt: 1,
        maxAttempts: 3
      }
    );

    const prompt = `Generate a high-fidelity, scientifically plausible procedural game Arena for "Opossum Ride Adventure".
      Arena ID: ${arenaId}. Category Seed: ${archetype.category} ("${archetype.name}").
      Active Rendering Mode: ${activeVisualsMode} (optimize sky gradients, sightlines, horizon geometry, curvature cues, and scenery layers for ${activeVisualsMode}).
      Previously Used Themes (FORBIDDEN - DO NOT REPEAT): ${this.usedThemes.join(", ") || "None"}.
      
      Procedural Guidance & Baseline Parameters:
      - Inspiration Seed: ${archetype.narrativeSeed}
      - Recommended Surface Substrate: ${archetype.surfaceType}
      - Sabine Acoustic Baseline: RT60 ~${archetype.acoustics.reverbDecaySec}s, Helmholtz resonance ~${archetype.acoustics.helmholtzHz}Hz, absorption alpha ~${archetype.acoustics.absorptionAlpha}.
      - Atmospheric Optical Sky: Zenith ${skyTemplate.zenithColor}, Horizon ${skyTemplate.horizonColor}, Time of Day "${skyTemplate.timeOfDayLabel}".
      - Geological Baseline: Biome "${archetype.locationHint.biome}", Elevation ${archetype.locationHint.elevationMeters}m, Air Density ${archetype.locationHint.airDensityKgM3} kg/m^3.
      
      Requirements:
      1. Synthesize a distinct and original arena dynamically (do not just copy the seed verbatim).
      2. Define 3 progressive levels within this arena with increasing difficulty and unique biomechanics.
      3. Create a unique, descriptive "placeId" with the prefix "ai_gen_" (e.g. "ai_gen_basalt_arch", "ai_gen_amber_canopy"). Do NOT use existing core place IDs like garden, forest, floor_foyer, etc.
      4. "theme" within each level should be a short evocative word.
      5. "surfaceType" within each level should be a descriptive phrase matching the physical substrate.
      6. "acoustics": Ultra-precise acoustical environment parameters derived from Sabine's equation (RT60: 0.2 - 3.5s, Helmholtz: 40 - 240Hz, absorption alpha: 0.05 - 0.85, Doppler clarity: 0.7 - 1.0).
      7. "longDescription": A concise 2-sentence scientific atmospheric description specifying geological strata, atmospheric pressure (kPa), air density (kg/m^3), friction coefficient, and acoustics.
      8. "visuals": Define dynamic scenery and optical Rayleigh scattering sky parameters ("skyColor", "horizonColor", "scenery": 3-5 unique object types, "fogDensity": 0.005 to 0.12, "ambientLight": 0.35 to 1.0, optional "timeOfDayLabel": "Dawn"|"Midday"|"Golden Hour"|"Dusk"|"Midnight Aurora"|"Starlight", optional "rayleighFactor": 0.4-1.6, optional "celestialBodies": array like ["low_golden_sun"] or ["waving_green_aurora_curtain","milky_way_band"]).
      9. "locationTelemetry": Bespoke geophysical telemetry ("placeName", "region", "country", "biome", "latitude", "longitude", "elevationMeters", "airDensityKgM3", "baseFriction", "reverbDecaySec", "helmholtzHz").
      10. Place 5 strategic hotspots (x: 0-2000, y: 0-1000) for items or events.
      
      Respond ONLY with a valid JSON object:
      {
        "name": "Unique Arena Name",
        "theme": "Atmospheric Theme Description",
        "inspirationType": "Real-World / Fictional Synthesis",
        "locationTelemetry": {
          "placeName": "Distinct Landmark",
          "region": "Geographic Region",
          "country": "Country or Realm",
          "biome": "Alpine Ridge",
          "latitude": 45.2,
          "longitude": -121.7,
          "elevationMeters": 1420,
          "airDensityKgM3": 1.06,
          "baseFriction": 0.84,
          "reverbDecaySec": 1.35,
          "helmholtzHz": 88
        },
        "levels": [
          { 
            "name": "Level 1 Name", 
            "placeId": "ai_gen_place_id", 
            "theme": "Serene", 
            "gravity": 0.98, 
            "windSpeed": 2.5, 
            "mooseDensity": 0.4, 
            "monkeyAggression": 0.2, 
            "feralPigDensity": 0.35,
            "surfaceType": "hexagonal basalt columns / damp pine needles", 
            "longDescription": "Concise 2-sentence scientific summary grounded in geological acoustics and microclimate physics.",
            "acoustics": {
              "reverbDecaySec": 1.45,
              "helmholtzHz": 85,
              "absorptionAlpha": 0.18,
              "dopplerFactor": 0.95
            },
            "visuals": { 
              "fogDensity": 0.02, 
              "skyColor": "#4A6B82", 
              "horizonColor": "#C38D9E",
              "scenery": ["basalt_pillar", "sea_mist", "coastal_cliff"],
              "ambientLight": 0.85 
            } 
          }
        ],
        "hotspots": [
          { "x": 500, "y": 300, "type": "energy_snack" }
        ]
      }`;

    let lastErr: unknown = null;
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      let currentModel = selectedModel;
      let charsReceived = 0;
      let currentPercent = 22;
      const attemptStartedAt = Date.now();

      const computeMonotonicPercent = (elapsedMs: number, chars: number): number => {
        // Real asymptotic saturation math: waiting saturates asymptotically toward 43%,
        // while live streamed JSON tokens drive progress smoothly from 44% -> 94%.
        const computed =
          chars > 0
            ? 44 + Math.round(50 * (chars / (chars + 1600)))
            : 22 + Math.round(21 * (1 - Math.exp(-elapsedMs / 16000)));
        currentPercent = Math.max(currentPercent, Math.min(94, computed));
        return currentPercent;
      };

      onProgress?.(currentPercent, "Opening Resilient Gemini Arena Synthesis Stream...", {
        phase: "waiting",
        elapsedMs: Date.now() - buildStartedAt,
        charsReceived: 0,
        activeModel: currentModel,
        attempt,
        maxAttempts
      });

      try {
        const result = await GeminiSystem.executeGenerateContent({
          model: selectedModel,
          contents: prompt,
          bypassErrorCooldown: true, // In-flight arena synthesis should not be blocked by transient cooldowns
          stream: true,
          inactivityTimeoutMs: 60000, // Only stall-abort if socket goes dark for 60s with zero heartbeats/tokens
          onStreamProgress: (evt) => {
            const totalElapsed = Date.now() - buildStartedAt;
            const attemptElapsed = Date.now() - attemptStartedAt;
            if (evt.model) {
              currentModel = evt.model;
            }
            if (typeof evt.chars === "number" && evt.chars > charsReceived) {
              charsReceived = evt.chars;
            }

            if (evt.type === "retry") {
              const targetNext = evt.nextModel || currentModel;
              const waitSec = ((evt.delayMs || 1500) / 1000).toFixed(1);
              currentPercent = Math.max(22, Math.min(currentPercent, 36));
              onProgress?.(
                currentPercent,
                `Upstream ${evt.statusCode || 503} on ${currentModel} — Switching to ${targetNext} in ${waitSec}s...`,
                {
                  phase: "retrying",
                  elapsedMs: totalElapsed,
                  charsReceived: 0,
                  activeModel: targetNext,
                  attempt,
                  maxAttempts,
                  detail: evt.message
                }
              );
              return;
            }

            const pct = computeMonotonicPercent(attemptElapsed, charsReceived);
            const isStreaming = charsReceived > 0 || evt.phase === "streaming";
            const label = isStreaming
              ? `Streaming Geological Blueprint & Biome Matrices (${charsReceived.toLocaleString()} chars)...`
              : attemptElapsed > 25000
              ? `Synthesizing Deep Arena Physics & Acoustics (${Math.round(totalElapsed / 1000)}s elapsed)...`
              : "Calculating Sabine Reverberation Tensors & Simulated 3-D Scenery...";

            onProgress?.(pct, label, {
              phase: isStreaming ? "streaming" : "waiting",
              elapsedMs: totalElapsed,
              charsReceived,
              activeModel: currentModel,
              attempt,
              maxAttempts
            });
          },
          config: GeminiSystem.buildModelRequestConfig(selectedModel, {
            responseMimeType: "application/json",
            maxOutputTokens: 8192,
            thinkingLevel: ThinkingLevel.LOW
          })
        });

        const rawText = result.text || "";
        const actualModelUsed = result.modelUsed || currentModel;
        const postCheck = GeminiSafety.validateOutput(rawText, "SMART_ARENAS_GENERATION");
        if (postCheck.violationDetected) {
          GeminiSystem.recordDriftIncident({
            modelId: actualModelUsed,
            userPrompt: prompt,
            rawOutput: rawText,
            sourceModule: "SMART_ARENAS_GENERATION",
            violationRules: postCheck.reasons
          });
          onProgress?.(100, "Safety Drift Quarantined — Containment Blueprint Applied", {
            phase: "complete",
            elapsedMs: Date.now() - buildStartedAt,
            charsReceived: rawText.length,
            activeModel: actualModelUsed,
            attempt,
            maxAttempts
          });
          return {
            ...SmartArenaOfflineGenerator.generateOfflineProceduralArena(arenaId),
            isAIGenerated: false
          };
        }

        const parsed = GeminiSystem.parseJsonResponse(rawText, result.finishReason);
        if (!parsed || typeof parsed.name !== "string" || !Array.isArray(parsed.levels) || parsed.levels.length === 0) {
          throw new Error("Incomplete arena JSON structure returned by Gemini.");
        }

        GeminiSystem.recordCleanResponse();
        onProgress?.(96, "Populating Markovian Moose, Monkey & Feral Pig Behavioral Matrices...", {
          phase: "parsing",
          elapsedMs: Date.now() - buildStartedAt,
          charsReceived: rawText.length,
          activeModel: actualModelUsed,
          attempt,
          maxAttempts
        });
        this.usedThemes.push(parsed.name);
        if (this.usedThemes.length > 20) this.usedThemes.shift();

        const telemetry = parsed.locationTelemetry;
        let blueprint: RealWorldArenaBlueprint;
        if (telemetry && typeof telemetry.placeName === "string") {
          const matchedBiome = VALID_BIOMES.includes(telemetry.biome) ? telemetry.biome : "Alpine Ridge";
          const baseElev = typeof telemetry.elevationMeters === "number" ? telemetry.elevationMeters : 650;
          const streetViewVector = GeminiStreetView.generatePanoVector(matchedBiome, 2000);
          blueprint = {
            placeName: telemetry.placeName,
            region: telemetry.region || "Procedural Sanctuary Sector",
            country: telemetry.country || "Global Reserve",
            biome: matchedBiome,
            coordinates: {
              lat: typeof telemetry.latitude === "number" ? telemetry.latitude : 38.5,
              lng: typeof telemetry.longitude === "number" ? telemetry.longitude : -78.3,
              altitudeMeters: baseElev
            },
            elevationProfile: GeminiEarth.generateElevationProfile(baseElev, Math.max(40, Math.round(baseElev * 0.14)), 2000, 25),
            streetViewVector,
            acoustics: {
              reverbDecaySec: typeof telemetry.reverbDecaySec === "number" ? telemetry.reverbDecaySec : (parsed.levels[0]?.acoustics?.reverbDecaySec ?? 1.2),
              helmholtzHz: typeof telemetry.helmholtzHz === "number" ? telemetry.helmholtzHz : (parsed.levels[0]?.acoustics?.helmholtzHz ?? 85),
              absorptionAlpha: parsed.levels[0]?.acoustics?.absorptionAlpha ?? 0.22,
              canopyEchoClarity: Number((1 - streetViewVector.canopyDensity * 0.4).toFixed(2))
            },
            environmentalPhysics: {
              baseFriction: typeof telemetry.baseFriction === "number" ? telemetry.baseFriction : 0.85,
              airDensityKgM3: typeof telemetry.airDensityKgM3 === "number" ? telemetry.airDensityKgM3 : 1.18,
              windVelocityMs: typeof parsed.levels[0]?.windSpeed === "number" ? parsed.levels[0].windSpeed : 3.2,
              gravityMs2: Number((((parsed.levels[0]?.gravity ?? 1) as number) * 9.81).toFixed(2))
            }
          };
        } else {
          blueprint = GeminiMaps.generateArenaBlueprint(arenaId);
        }

        const predictableName = buildPredictableArenaName(arenaId, parsed.name);
        const arena: SmartArenaConfig = {
          ...parsed,
          id: arenaId,
          predictableName,
          generatedAt: new Date().toISOString(),
          storageSource: "ram_disk",
          isAIGenerated: true,
          realWorldBlueprint: blueprint,
          levels: parsed.levels.map((l: any, i: number) => {
            const lvlId = (arenaId * 3) + i + 1;
            const rawPid = typeof l?.placeId === "string" && l.placeId.trim() ? l.placeId.trim() : `ai_gen_sector_${lvlId}`;
            const normalizedPid = rawPid.toLowerCase().startsWith("ai_gen_")
              ? rawPid
              : `ai_gen_${rawPid.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || `sector_${lvlId}`}`;
            const density = typeof l.feralPigDensity === "number" ? l.feralPigDensity : 0.4;
            const pigCount = Math.max(1, Math.round(density * 5));
            const spawnedPigs: FeralPigEntity[] = [];
            for (let p = 0; p < pigCount; p += 1) {
              const seed = lvlId * 500 + p * 31;
              const gender = p % 2 === 0 ? "Boar" : "Sow";
              const x = 250 + (p * 400);
              spawnedPigs.push(FeralPigManager.spawnFeralPig(seed, gender, "trail", x, 0));
            }
            return {
              ...l,
              id: lvlId,
              placeId: normalizedPid,
              surfaceType: (typeof l?.surfaceType === "string" && l.surfaceType.trim()) ? l.surfaceType : archetype.surfaceType,
              visuals: {
                fogDensity: typeof l?.visuals?.fogDensity === "number" ? l.visuals.fogDensity : 0.025,
                skyColor: l?.visuals?.skyColor || skyTemplate.zenithColor,
                horizonColor: l?.visuals?.horizonColor || skyTemplate.horizonColor,
                scenery: Array.isArray(l?.visuals?.scenery) ? l.visuals.scenery : ["terrain_ridge", "ambient_flora"],
                ambientLight: typeof l?.visuals?.ambientLight === "number" ? l.visuals.ambientLight : 0.85,
                isGeminiSky: true,
                timeOfDayLabel: l?.visuals?.timeOfDayLabel || skyTemplate.timeOfDayLabel,
                rayleighFactor: typeof l?.visuals?.rayleighFactor === "number" ? l.visuals.rayleighFactor : skyTemplate.rayleighFactor,
                celestialBodies: Array.isArray(l?.visuals?.celestialBodies) ? l.visuals.celestialBodies : skyTemplate.celestialBodies,
                cloudDensity: typeof l?.visuals?.cloudDensity === "number" ? l.visuals.cloudDensity : undefined
              },
              feralPigDensity: density,
              feralPigs: spawnedPigs
            };
          })
        };

        // Store compactly into bounded volatile RAM disk (evicting prior arenas so RAM stays minimal)
        SmartArenaRamDisk.put(arena);

        // Optionally preserve to Local Storage ONLY when explicitly toggled ON
        if (config?.preserveArenasLocalStorage) {
          GeminiLocalArenaStore.saveArena(arena, true);
        }

        // Preserve to GCS/GCP bucket asynchronously when GCS preservation is ON (default ON)
        if (GeminiGcp.getStorageConfig().enabled) {
          void GeminiCloudStorageClient.saveArena(arena).catch((gcsErr) => {
            console.warn("[SmartArenas GCS Sync]", gcsErr);
          });
        }

        onProgress?.(100, `Arena Blueprint Complete (${predictableName})!`, {
          phase: "complete",
          elapsedMs: Date.now() - buildStartedAt,
          charsReceived: rawText.length,
          activeModel: actualModelUsed,
          attempt,
          maxAttempts
        });
        return arena;
      } catch (error: any) {
        lastErr = error;
        const status = Number(error?.statusCode ?? error?.status ?? error?.httpStatus);
        const errMsg = error?.message || "Transient synthesis interruption";
        if (status === 400 || status === 401 || status === 403) {
          break;
        }
        if (attempt < maxAttempts) {
          const waitTotalMs = 1500 * attempt;
          const waitStart = Date.now();
          while (Date.now() - waitStart < waitTotalMs) {
            const remSec = ((waitTotalMs - (Date.now() - waitStart)) / 1000).toFixed(1);
            onProgress?.(
              15,
              `Attempt ${attempt} interrupted (${errMsg.slice(0, 60)}) — Re-synchronizing in ${remSec}s...`,
              {
                phase: "retrying",
                elapsedMs: Date.now() - buildStartedAt,
                charsReceived: 0,
                activeModel: selectedModel,
                attempt: attempt + 1,
                maxAttempts,
                detail: errMsg
              }
            );
            await new Promise((r) => setTimeout(r, 250));
          }
        }
      }
    }

    const finalMsg = lastErr instanceof Error ? lastErr.message : "Gemini Arena synthesis failed.";
    onProgress?.(0, `Arena Synthesis Halted: ${finalMsg}`, {
      phase: "error",
      elapsedMs: Date.now() - buildStartedAt,
      charsReceived: 0,
      activeModel: selectedModel,
      attempt: maxAttempts,
      maxAttempts,
      detail: finalMsg
    });
    throw lastErr instanceof Error ? lastErr : new Error(finalMsg);
  }
}
