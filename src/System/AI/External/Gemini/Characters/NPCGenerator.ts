/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CloudNPCConfig } from "./Types";

export class NPCGenerator {
  public static async synthesizeCloudNPC(
    prompt: string,
    speciesPreference?: CloudNPCConfig["species"]
  ): Promise<CloudNPCConfig> {
    const { GeminiSystem, DEFAULT_GEMINI_MODEL, GeminiSafety, ThinkingLevel } = await import("../index");
    const selectedModel = GeminiSystem.getConfig()?.selectedModel || DEFAULT_GEMINI_MODEL;

    const systemPrompt = `You are the Cloud NPC Character Synthesizer for "Opossum Ride Adventure".
Generate an original NPC based on the user prompt: "${prompt}".
Species requirement: ${speciesPreference || "Random (Moose, Monkey, FeralPig, Fairy, Elf, or Opossum)"}.

Respond strictly with a valid JSON object:
{
  "name": "Evocative Character Name",
  "species": "Moose" | "Monkey" | "FeralPig" | "Fairy" | "Elf" | "Opossum",
  "role": "Villain" | "Companion" | "Merchant" | "Guide" | "Wanderer",
  "scale": 0.8 to 1.3,
  "colorHex": "#RRGGBB",
  "behaviorModel": "Aggressive" | "Serene" | "Wandering" | "Strategic",
  "dialoguePrompt": "Brief 1-sentence immersive welcome dialogue."
}`;

    try {
      const response = await GeminiSystem.executeGenerateContent({
        model: selectedModel,
        contents: systemPrompt,
        config: GeminiSystem.buildModelRequestConfig(selectedModel, {
          responseMimeType: "application/json",
          maxOutputTokens: 2048,
          thinkingLevel: ThinkingLevel.LOW
        })
      });

      const parsed = GeminiSystem.parseJsonResponse(response.text || "{}", response.finishReason);
      return {
        id: `cloud-npc-${Date.now()}`,
        name: parsed.name || "Wandering Scholar",
        species: parsed.species || speciesPreference || "Opossum",
        role: parsed.role || "Companion",
        scale: typeof parsed.scale === "number" ? parsed.scale : 1.0,
        colorHex: parsed.colorHex || "#3b82f6",
        behaviorModel: parsed.behaviorModel || "Serene",
        dialoguePrompt: parsed.dialoguePrompt || "Greetings, traveler of the sanctuary.",
        renderCoordinates: { x: 500, y: 0, z: 120 }
      };
    } catch {
      return {
        id: `cloud-npc-fallback-${Date.now()}`,
        name: "Forest Wanderer",
        species: speciesPreference || "Opossum",
        role: "Wanderer",
        scale: 1.0,
        colorHex: "#10b981",
        behaviorModel: "Serene",
        dialoguePrompt: "Peace be upon your ride through the sanctuary.",
        renderCoordinates: { x: 500, y: 0, z: 120 }
      };
    }
  }
}
