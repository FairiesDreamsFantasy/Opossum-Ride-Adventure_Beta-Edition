/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { useState, useEffect } from "react";
import { GeminiSystem, GeminiSafety, DEFAULT_GEMINI_MODEL, ThinkingLevel } from "../../../AI/External/Gemini";
import { AIOpossum, OpossumSex, OpossumTab } from "../../../../Characters/Opossums/AI-Generated/Types";
import { resolveOpossumColorHex } from "../../../../Characters/Opossums/AI-Generated/ColorPalette";
import {
  enforceAIOpossumBiometrics,
  formatInchesCompact,
  formatInchesToFeetAndInches
} from "../../../../Characters/Opossums/AI-Generated/Biometrics";
import {
  OPOSSUM_AI_CATALOG_SYNC_EVENT,
  clearSavedOpossumCatalog,
  hydrateOpossumCatalog,
  loadSavedOpossumCatalog,
  saveOpossumCatalog
} from "./AICatalogStorage";
import { synthesizeProceduralPrototypes } from "./PrototypeSynthesizer";
import {
  buildCustomOpossumPrompt,
  buildPrototypeBatchPrompt,
  normalizeSynthesizedOpossum,
  preprocessOpossumPrompt,
  validateOpossumPromptPolicies
} from "./OpossumPromptBuilder";

export type { OpossumSex, OpossumTab, AIOpossum };
export {
  resolveOpossumColorHex,
  synthesizeProceduralPrototypes,
  enforceAIOpossumBiometrics,
  formatInchesCompact,
  formatInchesToFeetAndInches
};

let moduleAutoSynthesizedPrototypes = false;

/**
 * Global AI State for Opossum Generation (Thin React hook orchestrating flat domain modules)
 */
export const useOpossumAIState = () => {
  const [activeAITab, setActiveAITab] = useState<OpossumTab>("PUBLIC_DOMAIN");
  const [smartNarrative, setSmartNarrative] = useState("");
  const [quota, setQuota] = useState(100);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOpossums, setGeneratedOpossums] = useState<AIOpossum[]>(() => {
    return loadSavedOpossumCatalog() || synthesizeProceduralPrototypes(Date.now());
  });
  const [hasAnyKey, setHasAnyKey] = useState(false);
  const [hasPaidKey, setHasPaidKey] = useState(false);
  const [aiOpossumsEnabled, setAiOpossumsEnabled] = useState(true);
  const [showNetworkFeed, setShowNetworkFeed] = useState(true);

  useEffect(() => {
    saveOpossumCatalog(generatedOpossums);
  }, [generatedOpossums]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleCatalogSync = (ev: Event) => {
      const customEv = ev as CustomEvent<AIOpossum[]>;
      if (Array.isArray(customEv.detail)) {
        const clamped = hydrateOpossumCatalog(customEv.detail);
        setGeneratedOpossums((prev) =>
          JSON.stringify(prev) === JSON.stringify(clamped) ? prev : clamped
        );
      }
    };
    window.addEventListener(OPOSSUM_AI_CATALOG_SYNC_EVENT, handleCatalogSync);
    return () => window.removeEventListener(OPOSSUM_AI_CATALOG_SYNC_EVENT, handleCatalogSync);
  }, []);

  useEffect(() => {
    const updateKeyState = () => {
      const ready = GeminiSystem.isReady();
      const config = GeminiSystem.getConfig();
      setHasAnyKey(ready);
      setHasPaidKey(ready && config?.tier === "Paid");
      setAiOpossumsEnabled(config?.aiGeneratedOpossums ?? true);

      const status = GeminiSystem.getQuotaStatus();
      setQuota(Math.floor(status.percent));
    };

    updateKeyState();
    return GeminiSystem.subscribe(updateKeyState);
  }, []);

  /**
   * Generates a fresh batch of 4 prototype opossums (2 Jills, 2 Jacks) strictly obeying size minimums.
   */
  const regeneratePrototypes = async (): Promise<AIOpossum[]> => {
    const aiEnabled = GeminiSystem.getConfig()?.aiGeneratedOpossums ?? true;
    if (!GeminiSystem.isReady() || !aiEnabled || quota <= 0 || GeminiSystem.getRateLimiterStatus().isDriftLockoutActive) {
      const offlineBatch = synthesizeProceduralPrototypes(Date.now() + Math.floor(Math.random() * 10000));
      setGeneratedOpossums((prev) => [...prev.filter((o) => !o.isPrototype), ...offlineBatch]);
      return offlineBatch;
    }

    setIsGenerating(true);
    try {
      const currentConfig = GeminiSystem.getConfig();
      const selectedModel = currentConfig?.selectedModel || DEFAULT_GEMINI_MODEL;
      const protoPrompt = buildPrototypeBatchPrompt(hasPaidKey);

      const maxAttempts = 2;
      let parsed: any = null;
      let lastProtoErr: unknown = null;

      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        try {
          const res = await GeminiSystem.executeGenerateContent({
            model: selectedModel,
            contents: [{ role: "user", parts: [{ text: GeminiSafety.wrapSystemInstructions(protoPrompt) }] }],
            suppressGlobalBackoff: true,
            stream: true,
            inactivityTimeoutMs: 60000,
            config: GeminiSystem.buildModelRequestConfig(selectedModel, {
              responseMimeType: "application/json",
              maxOutputTokens: 8192,
              thinkingLevel: ThinkingLevel.LOW
            })
          });

          const rawText = res.text || "";
          const safety = GeminiSafety.validateOutput(rawText, "PROTOTYPE_OPOSSUM_BATCH");
          if (safety.violationDetected) {
            GeminiSystem.recordDriftIncident({
              modelId: selectedModel,
              userPrompt: protoPrompt,
              rawOutput: rawText,
              sourceModule: "PROTOTYPE_OPOSSUM_BATCH",
              violationRules: safety.reasons
            });
            const containedBatch = synthesizeProceduralPrototypes(Date.now());
            setGeneratedOpossums((prev) => [...prev.filter((o) => !o.isPrototype), ...containedBatch]);
            return containedBatch;
          }

          parsed = GeminiSystem.parseJsonResponse(rawText, res.finishReason);
          lastProtoErr = null;
          break;
        } catch (attemptErr: any) {
          lastProtoErr = attemptErr;
          const status = Number(attemptErr?.statusCode ?? attemptErr?.status ?? attemptErr?.httpStatus);
          if (status === 400 || status === 401 || status === 403 || status === 429 || attempt >= maxAttempts) {
            throw attemptErr;
          }
          await new Promise((r) => setTimeout(r, 600));
        }
      }

      if (!parsed && lastProtoErr) {
        throw lastProtoErr;
      }

      const list = Array.isArray(parsed?.prototypes) ? parsed.prototypes.slice(0, 4) : [];
      if (list.length === 0) {
        throw new Error("Gemini returned empty prototype list.");
      }

      GeminiSystem.recordCleanResponse();
      const stamp = Date.now();
      const synthesized: AIOpossum[] = list.map((rawOp: any, i: number) =>
        normalizeSynthesizedOpossum(rawOp, {
          id: `ai-proto-${stamp}-${i + 1}`,
          hasPaidKey,
          isPrototype: true
        })
      );

      setGeneratedOpossums((prev) => [...prev.filter((o) => !o.isPrototype), ...synthesized]);
      return synthesized;
    } catch (err) {
      console.warn("Gemini prototype regeneration error, preserving local procedural prototypes:", err);
      const localBatch = synthesizeProceduralPrototypes(Date.now());
      setGeneratedOpossums((prev) => [...prev.filter((o) => !o.isPrototype), ...localBatch]);
      return localBatch;
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    if (
      hasAnyKey &&
      aiOpossumsEnabled &&
      !moduleAutoSynthesizedPrototypes &&
      generatedOpossums.length > 0 &&
      generatedOpossums.every((o) => o.isPrototype)
    ) {
      moduleAutoSynthesizedPrototypes = true;
      regeneratePrototypes().catch(() => {});
    }
  }, [hasAnyKey, aiOpossumsEnabled]);

  const generateOpossum = async (prompt: string): Promise<{
    type: "question" | "generate" | "error";
    text: string;
    opossum?: AIOpossum;
  }> => {
    if (!aiOpossumsEnabled) {
      return {
        type: "error",
        text: "AI-Generated Opossums is currently OFF in 'Insert AI'. Enable it to synthesize custom opossums."
      };
    }
    if (!hasAnyKey || quota <= 0) {
      return {
        type: "error",
        text: "Please provide a valid Gemini API Key via 'Insert AI' to run dynamic fullstack opossum generation."
      };
    }

    const processedPrompt = preprocessOpossumPrompt(prompt);
    const policyResult = validateOpossumPromptPolicies(prompt, processedPrompt);
    if (policyResult.blockedMessage) {
      return {
        type: "question",
        text: policyResult.blockedMessage
      };
    }

    const limiterStatus = GeminiSystem.getRateLimiterStatus();
    if (limiterStatus.isDriftLockoutActive) {
      return {
        type: "error",
        text: `Drift Containment Shield Active (${limiterStatus.consecutiveDrifts} drifted responses contained). Please wait ${limiterStatus.driftLockoutRemainingSec}s before generating again.`
      };
    }

    setIsGenerating(true);

    try {
      const currentConfig = GeminiSystem.getConfig();
      const selectedModel = currentConfig?.selectedModel || DEFAULT_GEMINI_MODEL;
      const fullInstruction = buildCustomOpossumPrompt({
        rawPrompt: prompt,
        processedPrompt,
        hasPaidKey,
        customInstructions: currentConfig?.systemInstructions
      });

      const execRes = await GeminiSystem.executeGenerateContent({
        model: selectedModel,
        contents: [{ role: "user", parts: [{ text: fullInstruction }] }],
        stream: true,
        inactivityTimeoutMs: 60000,
        config: GeminiSystem.buildModelRequestConfig(selectedModel, {
          responseMimeType: "application/json",
          maxOutputTokens: 6144,
          thinkingLevel: ThinkingLevel.LOW
        })
      });
      const textResponse = execRes.text || "";

      const outputSafety = GeminiSafety.validateOutput(textResponse, "OPOSSUM_GENERATION_OUTPUT");
      if (outputSafety.violationDetected) {
        setIsGenerating(false);
        const { driftHandled, enforcement } = GeminiSystem.recordDriftIncident({
          modelId: selectedModel,
          userPrompt: prompt,
          rawOutput: textResponse,
          sourceModule: "OPOSSUM_GENERATION_OUTPUT",
          violationRules: outputSafety.reasons
        });
        const fallbackCharacter: AIOpossum = hydrateOpossumCatalog([
          {
            ...driftHandled.safeFallbackOpossum,
            id: `gen-drift-${Date.now()}`,
            isPaid: hasPaidKey,
            isPrototype: false,
            rides: 0
          }
        ])[0];
        setGeneratedOpossums((prev) => [fallbackCharacter, ...prev]);
        return {
          type: "generate",
          opossum: fallbackCharacter,
          text: enforcement.downshiftedFrom
            ? `Notice: Output adjusted to comply with safety mandates and AI Strength stepped down (${enforcement.downshiftedFrom} -> ${enforcement.currentStrength}) to prevent further drift.`
            : "Notice: Output adjusted to comply with safety mandates. A serene companion has been synthesized."
        };
      }
      GeminiSystem.recordCleanResponse();

      let parsedData: any = null;
      try {
        parsedData = GeminiSystem.parseJsonResponse(textResponse, execRes.finishReason);
      } catch {
        parsedData = { type: "question", explanation: textResponse };
      }

      if (parsedData.type === "generate" && parsedData.opossum) {
        const newOp = normalizeSynthesizedOpossum(parsedData.opossum, {
          id: `gen-${Date.now()}`,
          hasPaidKey,
          explanation: parsedData.explanation,
          isPrototype: false
        });

        setGeneratedOpossums((prev) => [newOp, ...prev.filter((p) => p.id !== newOp.id)]);
        setIsGenerating(false);

        return {
          type: "generate",
          text: parsedData.explanation,
          opossum: newOp
        };
      }

      setIsGenerating(false);
      return {
        type: "question",
        text: parsedData.explanation || textResponse
      };
    } catch (err: any) {
      console.error("Gemini Opossum Generation Error:", err);
      setIsGenerating(false);
      return {
        type: "error",
        text: `Synthesis Exception: ${err.message || "Failed to communicate with fullstack Gemini backend."}`
      };
    }
  };

  const reset = () => {
    const freshBatch = synthesizeProceduralPrototypes(Date.now());
    setGeneratedOpossums(freshBatch);
    clearSavedOpossumCatalog();
    return freshBatch;
  };

  const removeOpossum = (id: string) => {
    setGeneratedOpossums((prev) => prev.filter((o) => o.id !== id));
  };

  return {
    activeAITab,
    setActiveAITab,
    smartNarrative,
    setSmartNarrative,
    quota,
    isGenerating,
    generatedOpossums,
    hasAnyKey,
    hasPaidKey,
    aiOpossumsEnabled,
    showNetworkFeed,
    setShowNetworkFeed,
    generateOpossum,
    regeneratePrototypes,
    removeOpossum,
    reset
  };
};
