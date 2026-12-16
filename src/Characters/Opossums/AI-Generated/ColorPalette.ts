/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AIOpossum } from "./Types";

export const DESCRIPTIVE_HEX_MAP: Record<string, string> = {
  "soft silver": "#c9d1d9",
  "silver": "#c0c5ce",
  "natural gray": "#8c939e",
  "natural grey": "#8c939e",
  "light gray": "#b8bfc9",
  "light grey": "#b8bfc9",
  "dark gray": "#525866",
  "dark grey": "#525866",
  "slate charcoal": "#475569",
  "charcoal": "#364152",
  "pearl white": "#f4f1ea",
  "snow white": "#f8fafc",
  "ivory": "#f5f0e1",
  "cream": "#f3e5ab",
  "champagne": "#ead2ac",
  "sable": "#5c4033",
  "chestnut": "#7f462c",
  "tawny": "#b87333",
  "cinnamon": "#a65e2e",
  "cocoa": "#6e473b",
  "fawn": "#d2a679",
  "ochre": "#cc7722",
  "amber": "#d97706",
  "golden amber": "#f59e0b",
  "marigold": "#eab308",
  "bronze": "#a97142",
  "copper": "#b86b3d",
  "deep blue": "#2563eb",
  "sky blue": "#38bdf8",
  "cobalt": "#1d4ed8",
  "midnight blue": "#1e3a8a",
  "indigo": "#4338ca",
  "natural green": "#16a34a",
  "moss green": "#4d7c0f",
  "forest green": "#166534",
  "emerald": "#10b981",
  "teal": "#0d9488",
  "lavender": "#a78bfa",
  "amethyst": "#9333ea",
  "violet": "#7c3aed",
  "light pink": "#f9a8d4",
  "soft pink": "#f472b6",
  "blush pink": "#fda4af",
  "pink": "#f472b6",
  "rose": "#e11d48",
  "coral": "#fb7185",
  "peach": "#fdba74",
  "hazel": "#8b6914",
  "obsidian": "#18181b",
  "onyx": "#27272a",
  "black": "#1f2937",
  "white": "#f8fafc",
  "brown": "#78350f",
  "red": "#dc2626",
  "blue": "#3b82f6",
  "green": "#22c55e",
  "purple": "#9333ea",
  "gold": "#eab308",
  "orange": "#f97316",
  "yellow": "#facc15"
};

export function hslToHex(h: number, s: number, l: number): string {
  const sNorm = Math.max(0, Math.min(100, s)) / 100;
  const lNorm = Math.max(0, Math.min(100, l)) / 100;
  const a = sNorm * Math.min(lNorm, 1 - lNorm);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = lNorm - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

/**
 * Resolves any CSS color, hex code, or natural descriptive palette string
 * into a guaranteed valid CSS/Canvas hex color.
 */
export function resolveOpossumColorHex(colorInput?: string, explicitHex?: string): string {
  if (explicitHex && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(explicitHex.trim())) {
    return explicitHex.trim();
  }
  const raw = (colorInput || "").trim();
  if (!raw) return "#9ca3af";
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(raw)) {
    return raw;
  }
  const lower = raw.toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  if (DESCRIPTIVE_HEX_MAP[lower]) {
    return DESCRIPTIVE_HEX_MAP[lower];
  }
  for (const [key, hex] of Object.entries(DESCRIPTIVE_HEX_MAP)) {
    if (lower.includes(key)) {
      return hex;
    }
  }
  // Deterministic spectral hash fallback so unseen color phrases produce a vivid non-black chromatic hue
  let hash = 2166136261;
  for (let i = 0; i < lower.length; i += 1) {
    hash ^= lower.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hue = Math.abs(hash) % 360;
  const sat = 38 + (Math.abs(hash >> 8) % 35);
  const lit = 48 + (Math.abs(hash >> 16) % 24);
  return hslToHex(hue, sat, lit);
}

export interface ResolvedAIOpossumPalette {
  coatHex: string;
  earHex: string;
  innerEarHex: string;
  tailHex: string;
  noseHex: string;
  eyeHex: string;
}

export function buildResolvedAIOpossumPalette(op: Partial<AIOpossum>): ResolvedAIOpossumPalette {
  return {
    coatHex: resolveOpossumColorHex(op.color, op.colorHex),
    earHex: resolveOpossumColorHex(op.earColor, op.earColorHex),
    innerEarHex: resolveOpossumColorHex(op.innerEarColor, op.innerEarColorHex),
    tailHex: resolveOpossumColorHex(op.tailColor, op.tailColorHex),
    noseHex: resolveOpossumColorHex(op.noseColor, op.noseColorHex),
    eyeHex: resolveOpossumColorHex(op.eyeColor, op.eyeColorHex)
  };
}
