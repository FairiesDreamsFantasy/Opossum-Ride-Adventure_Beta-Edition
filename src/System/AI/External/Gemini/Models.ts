/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AITier, TTSVoice } from "./Defaults";

export enum ThinkingLevel {
  THINKING_LEVEL_UNSPECIFIED = "THINKING_LEVEL_UNSPECIFIED",
  MINIMAL = "MINIMAL",
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  XHIGH = "XHIGH"
}

/**
 * Strips accidental .env prefixes, Bearer prefixes, outer quotes, whitespace, and zero-width characters
 * from pasted API keys without corrupting valid characters.
 */
export function normalizeGeminiApiKey(raw: string): string {
  return (raw || "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim()
    .replace(/^(GEMINI_API_KEY|GOOGLE_API_KEY|API_KEY)\s*=\s*/i, "")
    .replace(/^Bearer\s+/i, "")
    .trim()
    .replace(/^["'`]+|["'`]+$/g, "")
    .trim();
}

export interface ApiKeyShapeDiagnostic {
  normalizedLength: number;
  maskedPreview: string;
  startsWithAIza: boolean;
  hasInternalWhitespace: boolean;
  looksValidGoogleKey: boolean;
  warning: string | null;
}

export function inspectApiKeyShape(raw: string): ApiKeyShapeDiagnostic {
  const clean = normalizeGeminiApiKey(raw);
  const len = clean.length;
  const startsWithAIza = clean.startsWith("AIza");
  const hasInternalWhitespace = /\s/.test(clean);
  const maskedPreview =
    len === 0
      ? "Empty"
      : len <= 8
      ? `${clean.slice(0, Math.min(4, len))}•••• (${len} chars)`
      : `${clean.slice(0, 4)}••••${clean.slice(-4)} (${len} chars)`;

  let warning: string | null = null;
  if (len > 0) {
    if (hasInternalWhitespace) {
      warning = "Key contains spaces or line breaks. Remove any internal whitespace.";
    } else if (!startsWithAIza) {
      warning = `Entered value starts with "${clean.slice(0, 4)}" (${len} chars). Valid Google Gemini API keys begin with "AIza" (~39 chars) — ensure your browser didn't autofill a password or other key.`;
    } else if (len < 30) {
      warning = `Key appears truncated (${len} chars). Google Gemini API keys are typically ~39 characters.`;
    }
  }

  return {
    normalizedLength: len,
    maskedPreview,
    startsWithAIza,
    hasInternalWhitespace,
    looksValidGoogleKey: startsWithAIza && !hasInternalWhitespace && len >= 30,
    warning
  };
}

export interface ModelOption {
  id: string;
  name: string;
  description: string;
  tierRequirement: AITier;
}

export const AVAILABLE_GEMINI_MODELS: ModelOption[] = [
  { id: "gemini-4-hydrogen", name: "Gemini 4 Hydrogen", description: "Default Free Gemini 4 fast reasoning, multimodal dialogue & scientific procedural generation", tierRequirement: "Free" },
  { id: "gemini-3.1-flash-lite", name: "Gemini 3.1 Flash Lite", description: "Ultra-low latency micro-inferences & fast state updates", tierRequirement: "Free" },
  { id: "gemini-3.8-flash", name: "Gemini 3.8 Flash", description: "High-precision STEM reasoning & atmospheric physics simulation", tierRequirement: "Free" },
  { id: "gemini-3.8-flash-lite-tts", name: "Gemini 3.8 Flash Lite TTS", description: "High-efficiency, low-latency, cost-optimized audio generation", tierRequirement: "Free" },
  { id: "gemini-3.8-flash-tts", name: "Gemini 3.8 Flash TTS", description: "Flagship audio model for custom voice personas and vocal bursts", tierRequirement: "Free" },
  { id: "gemini-4-live", name: "Gemini 4 Live", description: "Real-time low-latency native audio & voice conversation engine", tierRequirement: "Free" },
  { id: "gemini-4-live-translate", name: "Gemini 4 Live Translate", description: "Real-time speech-to-speech voice translation engine", tierRequirement: "Free" },
  { id: "gemini-flash-latest", name: "Gemini Flash Latest", description: "Legacy general-purpose multimodal alias for backward compatibility", tierRequirement: "Free" },
  { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash", description: "Standard multimodal speed & procedural level generation", tierRequirement: "Free" },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", description: "Advanced complex spatial geometry & high-precision STEM reasoning", tierRequirement: "Free" },
  { id: "gemini-4-neon", name: "Gemini 4 Neon", description: "Paid high-intelligence Gemini 4 flagship for complex STEM, geometry & world synthesis", tierRequirement: "Paid" },
  { id: "gemini-4-argon", name: "Gemini 4 Argon", description: "Paid balanced Gemini 4 engine for multi-level arena campaigns & opponent tactics", tierRequirement: "Paid" },
  { id: "gemini-4-carbon", name: "Gemini 4 Carbon", description: "Paid deep-reasoning Gemini 4 engine for architectural design & rigorous proofs", tierRequirement: "Paid" },
  { id: "gemini-3.1-flash-lite-image", name: "Gemini 3.1 Flash Lite Image", description: "Paid rapid visual concept synthesis & texture generation", tierRequirement: "Paid" },
  { id: "gemini-nano-banana-2.1", name: "Gemini Nano Banana 2.1", description: "Paid high-resolution 1K-4K imagery & scenery synthesis", tierRequirement: "Paid" },
  { id: "gemini-3.1-pro-preview", name: "Gemini 3.1 Pro", description: "Paid complex spatial geometry & mathematical landscape synthesis", tierRequirement: "Paid" }
];

export const AVAILABLE_TTS_VOICES: { id: TTSVoice; label: string }[] = [
  { id: "Kore", label: "Kore (Balanced)" },
  { id: "Zephyr", label: "Zephyr (Breezy)" },
  { id: "Puck", label: "Puck (Playful)" },
  { id: "Charon", label: "Charon (Deep)" },
  { id: "Fenrir", label: "Fenrir (Primal)" }
];
