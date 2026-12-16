/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AIOpossum, OpossumSex } from "../../../../Characters/Opossums/AI-Generated/Types";
import { hslToHex } from "../../../../Characters/Opossums/AI-Generated/ColorPalette";
import {
  deriveAIOpossumBiometrics,
  enforceAIOpossumBiometrics
} from "../../../../Characters/Opossums/AI-Generated/Biometrics";

const JILL_PREFIXES = ["Aurelia", "Velvet", "Saffron", "Bramble", "Willow", "Clover", "Zinnia", "Sorrel", "Briar", "Lyric"];
const JACK_PREFIXES = ["Cedric", "Rowan", "Kestrel", "Bram", "Thistle", "Oakhaven", "Alder", "Flint", "Soren", "Linden"];
const ECOLOGICAL_EPITHETS = ["Glade", "Crest", "Hollow", "Mist", "Brook", "Meadow", "Vale", "Fern", "Tide", "Spruce"];
const EYE_PALETTES = [
  { name: "Cobalt", hex: "#2563eb" },
  { name: "Emerald", hex: "#10b981" },
  { name: "Golden Amber", hex: "#f59e0b" },
  { name: "Violet", hex: "#7c3aed" },
  { name: "Hazel", hex: "#8b6914" },
  { name: "Copper", hex: "#b86b3d" }
];
const JILL_ACCESSORIES_POOL = [
  "Botanical Laurel Clip",
  "Woven Reed Bracelet",
  "Starlight Medallion",
  "Moonstone Brooch",
  "Clover Anklet"
];

/**
 * Generates 4 completely non-hardcoded prototype opossums (2 Jills, 2 Jacks) using Mulberry32 procedural math.
 * Strictly enforces Jill (>= 60" shoulder, >= 84" length) and Jack (>= 36" shoulder, >= 58" length) floors.
 */
export function synthesizeProceduralPrototypes(seedBase: number = Date.now()): AIOpossum[] {
  let prngA = (Math.floor(seedBase) ^ 0x9e3779b9) | 0;
  const prng = () => {
    prngA = (prngA + 0x6d2b79f5) | 0;
    let t = Math.imul(prngA ^ (prngA >>> 15), 1 | prngA);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pick = <T,>(arr: T[]): T => arr[Math.floor(prng() * arr.length)];
  const usedNames = new Set<string>();

  return ([0, 1, 2, 3] as const).map((idx) => {
    const sex: OpossumSex = idx % 2 === 0 ? "Jill" : "Jack";
    let name = "";
    for (let attempt = 0; attempt < 12; attempt += 1) {
      const candidate = `${pick(sex === "Jill" ? JILL_PREFIXES : JACK_PREFIXES)} ${pick(ECOLOGICAL_EPITHETS)}`;
      if (!usedNames.has(candidate)) {
        name = candidate;
        break;
      }
    }
    if (!name) name = `${sex === "Jill" ? "Aster" : "Juniper"} Specimen ${idx + 1}`;
    usedNames.add(name);

    // Jills scale >= 0.96 (>= 65.8" shoulder / >= 88.3" length), Jacks scale >= 0.65 (>= 39.0" shoulder)
    const scale =
      sex === "Jill"
        ? Number((0.96 + prng() * 0.28).toFixed(2))
        : Number((0.72 + prng() * 0.42).toFixed(2));
    const sizeCategory: AIOpossum["sizeCategory"] =
      scale < 0.92 ? "Small" : scale < 1.08 ? "Medium" : scale < 1.22 ? "Large" : "Extra-Large";
    const snoutLength: AIOpossum["snoutLength"] = pick(["Standard", "Long", "Short"]);
    const eye = pick(EYE_PALETTES);

    const coatHue = Math.round(prng() * 360);
    const coatSat = Math.round(12 + prng() * 38);
    const coatLit = sex === "Jill" ? Math.round(58 + prng() * 24) : Math.round(32 + prng() * 28);
    const colorHex = hslToHex(coatHue, coatSat, coatLit);
    const earHex = sex === "Jill"
      ? hslToHex((coatHue + 330) % 360, 42, 74)
      : hslToHex(coatHue, 16, 26);
    const innerEarHex = hslToHex(342, 65, 76);
    const noseHex = hslToHex(348, 72, 72);
    const tailHex = hslToHex(345, 48, 72);

    const coatLabel = coatSat < 18
      ? (coatLit > 65 ? "Pearl Mist" : coatLit > 48 ? "Soft Silver" : "Slate Ash")
      : (coatHue < 50 ? "Warm Chestnut" : coatHue < 160 ? "Moss Tint" : coatHue < 250 ? "Twilight Mist" : "Heather Bloom");

    const furryFacePercent = Math.round(55 + prng() * 45);
    const skinTone: "Light" | "Dark" = coatLit > 52 ? "Light" : "Dark";
    const vocalSource: AIOpossum["vocalSource"] = prng() > 0.25 ? "Cloud Network Synthesis" : "Local Synthesizer";
    const hasJillAccessory = sex === "Jill" && prng() > 0.35;
    const accessories = hasJillAccessory ? [pick(JILL_ACCESSORIES_POOL)] : [];
    const biometrics = deriveAIOpossumBiometrics(sex, scale, snoutLength, 0.94 + prng() * 0.12);

    return enforceAIOpossumBiometrics({
      id: `proto-${sex.toLowerCase()}-${Math.floor(seedBase % 100000)}-${idx + 1}`,
      name,
      sex,
      isPaid: false,
      isPrototype: true,
      size: scale,
      sizeCategory,
      color: coatLabel,
      colorHex,
      furType: prng() > 0.15 ? "Furry" : "Smooth",
      faceType: furryFacePercent >= 40 ? "Furry" : "Non-Furry",
      accessories,
      skinTone,
      earColor: sex === "Jill" ? "Blush Pink" : "Charcoal",
      earColorHex: earHex,
      tailColor: "Rose Pink",
      tailColorHex: tailHex,
      noseColor: "Soft Pink",
      noseColorHex: noseHex,
      eyeColor: eye.name,
      eyeColorHex: eye.hex,
      innerEarColor: "Blush Pink",
      innerEarColorHex: innerEarHex,
      rides: 0,
      description: `A mathematically synthesized ${sex} prototype featuring a ${coatLabel.toLowerCase()} coat, ${eye.name.toLowerCase()} eyes, and ${vocalSource.toLowerCase()} acoustics.`,
      vocalSource,
      neckRibbonColor: sex === "Jack" ? "Multi-colored" : "None",
      earSize: pick(["Small", "Medium", "Large"]),
      furryFacePercent,
      eyebrows: sex === "Jack" ? pick(["Standard", "Bushy"]) : pick(["None", "Standard"]),
      snoutLength,
      hasJewellery: hasJillAccessory,
      animationStyle: prng() > 0.5 ? "Dynamic Scurry" : "Standard Opossum",
      ...biometrics
    });
  });
}
