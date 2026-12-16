/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GeminiSafety } from "../../../AI/External/Gemini";
import { AIOpossum, OpossumSex } from "../../../../Characters/Opossums/AI-Generated/Types";
import { resolveOpossumColorHex } from "../../../../Characters/Opossums/AI-Generated/ColorPalette";
import {
  AI_OPOSSUM_BIOMETRIC_MINIMUMS,
  deriveAIOpossumBiometrics,
  enforceAIOpossumBiometrics
} from "../../../../Characters/Opossums/AI-Generated/Biometrics";

export function preprocessOpossumPrompt(prompt: string): string {
  let processedPrompt = prompt;
  const generalChatMatch = prompt.match(/<!--General Chat Start-->([\s\S]*?)<!--General Chat End-->/i);
  const descriptionMatch = prompt.match(/<!--Opossum Description Start-->([\s\S]*?)<!--Opossum Description End-->/i);

  if (generalChatMatch || descriptionMatch) {
    processedPrompt = (generalChatMatch?.[1] || "") + "\n" + (descriptionMatch?.[1] || "");
  }

  processedPrompt = processedPrompt.replace(/<!--[\s\S]*?-->/g, "");
  return processedPrompt
    .split("\n")
    .map((line) => {
      const lineWithoutHashtags = line.replace(/#\w+/g, "TOKEN");
      const commentIdx = lineWithoutHashtags.search(/\/\/|#/);
      if (commentIdx !== -1) {
        const charAtIdx = lineWithoutHashtags.charAt(commentIdx);
        return line.substring(
          0,
          line.indexOf(
            charAtIdx,
            line.search(new RegExp(`[^#\\w]${charAtIdx === "#" ? "\\#" : "\\/\\/"}`)) + 1
          )
        );
      }
      return line;
    })
    .join("\n");
}

export function validateOpossumPromptPolicies(
  rawPrompt: string,
  processedPrompt: string
): { blockedMessage?: string } {
  const lowerPrompt = processedPrompt.toLowerCase();

  const hasHashtagKid = /#\w*kid\w*/i.test(rawPrompt);
  const isExemptBrand =
    lowerPrompt.includes("pbs kids") ||
    lowerPrompt.includes("national geographic kids") ||
    lowerPrompt.includes("tom & jerry kids");

  if (lowerPrompt.includes("kid") && !isExemptBrand && !hasHashtagKid) {
    return {
      blockedMessage:
        "Kids are baby goats! A definition of a kid is a baby goat. To prevent confusion, please use 'child-friendly' or 'idren-friendly' instead. Refer to https://en.wikipedia.org/wiki/Goat to overstand what a kid is.\n\nWould you like to generate an opossum to ride for your adventure?"
    };
  }

  const safetyCheck = GeminiSafety.validatePrompt(rawPrompt, "OPOSSUM_SELECTION_USER_PROMPT");
  if (safetyCheck.violationDetected) {
    return {
      blockedMessage:
        safetyCheck.blockedMessage ||
        "Request blocked under the Zero-Tolerance Anti-Spanking & Child Safety Mandate."
    };
  }

  if (
    lowerPrompt.includes("fetish") ||
    lowerPrompt.includes("sexual") ||
    lowerPrompt.includes("erotica") ||
    lowerPrompt.includes("pornography")
  ) {
    return {
      blockedMessage:
        "Sorry, we can't generate this opossum for fetishism because, this is a 'Babylonian norm' what I opposed. For your safety; this opossum will not be used for fetishism, sexualized, used for sexualization, pornography, erotica, and other sex/erotica/fetishism-related uses."
    };
  }

  return {};
}

export function buildPrototypeBatchPrompt(hasPaidKey: boolean): string {
  const jillMin = AI_OPOSSUM_BIOMETRIC_MINIMUMS.Jill;
  const jackMin = AI_OPOSSUM_BIOMETRIC_MINIMUMS.Jack;

  return `You are the character sculptor for "Opossum Ride Adventure".
Synthesize 4 distinct, original, open-source rideable giant opossum prototypes (2 "Jill" females and 2 "Jack" males).
Avoid generic cliché names; invent evocative ecological, botanical, or celestial names.
User Upgrade Tier: ${hasPaidKey ? "PAID (unrestricted)" : "FREE (Jacks MUST wear Multi-colored neck ribbon and have hasJewellery: false; Jills are unrestricted)"}.

NON-NEGOTIABLE BIOMETRIC SIZE STANDARDS (CRITICAL - DO NOT DRIFT TO SMALL REAL-WORLD OPOSSUMS):
- ALL JILL OPOSSUMS ("Jill"):
  * MINIMUM shoulderHeightInches: ${jillMin.minShoulderHeightInches} inches (5 feet) — typical 62 to 78 inches!
  * MINIMUM bodyLengthInches: ${jillMin.minBodyLengthInches} inches (7 feet) — typical 86 to 108 inches!
  * MINIMUM bodyWidthInches: ${jillMin.minBodyWidthInches} inches; size float: 0.94 to 1.30.
- ALL JACK OPOSSUMS ("Jack"):
  * MINIMUM shoulderHeightInches: ${jackMin.minShoulderHeightInches} inches (3 feet) — typical 37 to 66 inches!
  * MINIMUM bodyLengthInches: ${jackMin.minBodyLengthInches} inches — typical 60 to 90 inches!
  * MINIMUM bodyWidthInches: ${jackMin.minBodyWidthInches} inches; size float: 0.62 to 1.25.

Respond strictly with a valid JSON object:
{
  "prototypes": [
    {
      "name": "Original Two-Word Name",
      "sex": "Jill" | "Jack",
      "size": 0.92 to 1.25 (or >= 0.62 for compact Jack),
      "sizeCategory": "Small" | "Medium" | "Large" | "Extra-Large",
      "color": "Descriptive Coat Name",
      "colorHex": "#RRGGBB",
      "furType": "Furry" | "Smooth",
      "faceType": "Furry" | "Non-Furry",
      "furryFacePercent": 45 to 100,
      "earSize": "Small" | "Medium" | "Large",
      "eyebrows": "Standard" | "Bushy" | "None",
      "snoutLength": "Standard" | "Long" | "Short",
      "earColor": "Descriptive Color",
      "earColorHex": "#RRGGBB",
      "innerEarColor": "Descriptive Color",
      "innerEarColorHex": "#RRGGBB",
      "tailColor": "Descriptive Color",
      "tailColorHex": "#RRGGBB",
      "noseColor": "Descriptive Color",
      "noseColorHex": "#RRGGBB",
      "eyeColor": "Descriptive Color",
      "eyeColorHex": "#RRGGBB",
      "skinTone": "Light" | "Dark",
      "accessories": string[],
      "hasJewellery": boolean,
      "neckRibbonColor": "Multi-colored" | "None",
      "vocalSource": "Cloud Network Synthesis",
      "animationStyle": "Standard Opossum" | "Dynamic Scurry",
      "bodyWidthInches": number,
      "bodyLengthInches": number,
      "headWidthInches": number,
      "headHeightInches": number,
      "shoulderHeightInches": number,
      "description": "Concise 1-sentence artistic character bio."
    }
  ]
}`;
}

export function buildCustomOpossumPrompt(params: {
  rawPrompt: string;
  processedPrompt: string;
  hasPaidKey: boolean;
  customInstructions?: string;
}): string {
  const lowerPrompt = params.processedPrompt.toLowerCase();
  const hasDwarfism =
    lowerPrompt.includes("dwarfism") ||
    lowerPrompt.includes("short") ||
    (lowerPrompt.match(/\d+ feet/) &&
      parseInt(lowerPrompt.match(/(\d+) feet/)?.[1] || "5", 10) < 4);

  const jillMin = AI_OPOSSUM_BIOMETRIC_MINIMUMS.Jill;
  const jackMin = AI_OPOSSUM_BIOMETRIC_MINIMUMS.Jack;

  const basePrompt = `You are the advanced Gemini AI Game Subsystem for "Opossum Ride Adventure".
The player has provided their own Gemini API key and typed the following prompt:
"${params.rawPrompt}"

Current System Info:
- User Upgrade Tier: ${params.hasPaidKey ? "PAID/PREMIUM (Unlimited customization, no restrictions)" : "FREE/STANDARD TIER (Limited Jack customization, Jills are fully free)"}
- Special Accommodation: ${hasDwarfism ? "Dwarfism/Height scaling requested (Scale down to accommodate smaller riders while honoring 3 ft Jack floor)" : "Standard scaling"}

NON-NEGOTIABLE BIOMETRIC SIZE STANDARDS (CRITICAL - DO NOT DRIFT SMALLER):
- These are giant rideable steed opossums, NEVER tiny wild opossums.
- IF sex == "Jill":
  * shoulderHeightInches MUST BE >= ${jillMin.minShoulderHeightInches} (minimum 5 feet / 60 inches).
  * bodyLengthInches MUST BE >= ${jillMin.minBodyLengthInches} (minimum 7 feet / 84 inches).
  * size MUST BE >= ${jillMin.minScale}.
- IF sex == "Jack":
  * shoulderHeightInches MUST BE >= ${jackMin.minShoulderHeightInches} (minimum 3 feet / 36 inches).
  * bodyLengthInches MUST BE >= ${jackMin.minBodyLengthInches}.
  * size MUST BE >= ${jackMin.minScale}.

SAFETY & CULTURAL RULES:
- BABYLON-FREE MANDATE: Always prioritize wholesome, artistic, and respectful content. Oppose "Babylonian norms" like vanity, materialism, and fetishism.
- FETISHISM BLOCK: Strictly refuse any request for fetishism, erotica, or sexualized content.
- RELIGION TIERING:
  * Christianity is a PAID feature. If a free user requests it, classify as "question" and explain that an upgrade is required.
  * Rastafari is FREE and OPEN for everyone. If requested, respond with: "A Rastafarian opossum... or Rastafari opossum? No problem! This is a crafted work of art what you are making. This is going to be good... and you may continue on."

CLASSIFICATION RULES:
- If asking questions about jacks, jills, or opossum topics in general, classify as "question".
- If trying to generate or customize an opossum, classify as "generate".

GENERATION RULES (IF "generate"):
- Gender: Determine if "Jill" or "Jack".
- Name: Invent a unique, artistic, open-source original name inspired by the player's prompt (never reuse stale boilerplate names).
- Jills: Fully free to generate with no restrictions.
- Jacks on FREE TIER (${!params.hasPaidKey ? "ACTIVE" : "INACTIVE"}):
  * Ribbon: Free jacks MUST wear a multi-colored ribbon around their neck ("Multi-colored") and set hasJewellery: false.
  * Size: "Small", "Medium", "Large", "Extra-Large".
  * Furry Face Level: 0% to 100%.
  * Ear Size: "Small", "Medium", "Large".
  * Eyebrows: "Standard", "Bushy", "None".
  * Audio: High-quality synthesis (vocalSource: "Cloud Network Synthesis").

HEIGHT ACCOMMODATION:
- If dwarfism or short height detected, respond with: "Dwarfism? No problem!! I'll generate a smaller sized jack opossum just for your size. Thanks for reminding me about dwarfism-related height."
- Keep Jack shoulderHeightInches >= 36 (3 feet minimum) and size between 0.60 and 0.75.

You MUST respond strictly with a valid JSON object matching this schema:
{
  "type": "question" | "generate",
  "explanation": "A friendly, scientific, and detailed response back to the player.",
  "opossum": {
    "name": "The parsed/generated original name",
    "sex": "Jill" | "Jack",
    "size": float (Jill >= 0.92 up to 1.4, Jack >= 0.60 up to 1.4),
    "sizeCategory": "Small" | "Medium" | "Large" | "Extra-Large",
    "color": "The coat color description",
    "colorHex": "#RRGGBB",
    "furType": "Furry" | "Smooth",
    "faceType": "Furry" | "Non-Furry",
    "furryFacePercent": number (0 to 100),
    "earSize": "Small" | "Medium" | "Large",
    "eyebrows": "Standard" | "Bushy" | "None",
    "snoutLength": "Standard" | "Long" | "Short",
    "earColor": "color",
    "earColorHex": "#RRGGBB",
    "innerEarColor": "color",
    "innerEarColorHex": "#RRGGBB",
    "tailColor": "color",
    "tailColorHex": "#RRGGBB",
    "noseColor": "color",
    "noseColorHex": "#RRGGBB",
    "eyeColor": "color",
    "eyeColorHex": "#RRGGBB",
    "skinTone": "Light" | "Dark",
    "accessories": string[],
    "hasJewellery": boolean,
    "neckRibbonColor": "Multi-colored" | "None",
    "vocalSource": "Cloud Network Synthesis" | "Local Synthesizer",
    "animationStyle": "Standard Opossum" | "Dynamic Scurry",
    "bodyWidthInches": number,
    "bodyLengthInches": number,
    "headWidthInches": number,
    "headHeightInches": number,
    "shoulderHeightInches": number
  }
}
Do not include markdown outside of the JSON block.`;

  const wrapped = GeminiSafety.wrapSystemInstructions(basePrompt);
  if (params.customInstructions && params.customInstructions.trim().length > 0) {
    return `CUSTOM PLAYER INSTRUCTIONS:\n${params.customInstructions}\n\n${wrapped}`;
  }
  return wrapped;
}

export function normalizeSynthesizedOpossum(
  rawOp: any,
  opts: { id: string; hasPaidKey: boolean; explanation?: string; isPrototype?: boolean }
): AIOpossum {
  const finalSex: OpossumSex = rawOp?.sex === "Jack" ? "Jack" : "Jill";
  const isFreeJack = finalSex === "Jack" && !opts.hasPaidKey;
  let finalRibbon = rawOp?.neckRibbonColor || "None";
  let finalJewellery = Boolean(rawOp?.hasJewellery);
  let finalAccessories = Array.isArray(rawOp?.accessories)
    ? rawOp.accessories.filter((a: any) => typeof a === "string" && a.trim().length > 0)
    : [];

  if (isFreeJack) {
    finalRibbon = "Multi-colored";
    finalJewellery = false;
    finalAccessories = finalAccessories.filter(
      (a: string) => !/earring|necklace|ring|bracelet|jewel/i.test(a)
    );
  }

  const finalFurryFace =
    typeof rawOp?.furryFacePercent === "number" ? rawOp.furryFacePercent : 80;
  const scale = typeof rawOp?.size === "number" ? rawOp.size : 1.0;
  const snout: "Standard" | "Long" | "Short" =
    rawOp?.snoutLength === "Long" || rawOp?.snoutLength === "Short" ? rawOp.snoutLength : "Standard";
  const computedBiometrics = deriveAIOpossumBiometrics(finalSex, scale, snout, 1.0);

  return enforceAIOpossumBiometrics({
    id: opts.id,
    name: rawOp?.name || "Synthesized Opossum",
    sex: finalSex,
    isPaid: opts.hasPaidKey,
    isPrototype: Boolean(opts.isPrototype),
    size: scale,
    sizeCategory: rawOp?.sizeCategory || "Medium",
    color: rawOp?.color || "Soft Silver",
    colorHex: resolveOpossumColorHex(rawOp?.color, rawOp?.colorHex),
    furType: rawOp?.furType === "Smooth" ? "Smooth" : "Furry",
    faceType: rawOp?.faceType || (finalFurryFace > 30 ? "Furry" : "Non-Furry"),
    furryFacePercent: finalFurryFace,
    earSize: rawOp?.earSize || "Medium",
    eyebrows: rawOp?.eyebrows || "None",
    snoutLength: snout,
    earColor: rawOp?.earColor || (finalSex === "Jack" ? "Dark Gray" : "Soft Pink"),
    earColorHex: resolveOpossumColorHex(
      rawOp?.earColor || (finalSex === "Jack" ? "Dark Gray" : "Soft Pink"),
      rawOp?.earColorHex
    ),
    tailColor: rawOp?.tailColor || "Soft Pink",
    tailColorHex: resolveOpossumColorHex(rawOp?.tailColor || "Soft Pink", rawOp?.tailColorHex),
    noseColor: rawOp?.noseColor || "Blush Pink",
    noseColorHex: resolveOpossumColorHex(rawOp?.noseColor || "Blush Pink", rawOp?.noseColorHex),
    eyeColor: rawOp?.eyeColor || "Deep Blue",
    eyeColorHex: resolveOpossumColorHex(rawOp?.eyeColor || "Deep Blue", rawOp?.eyeColorHex),
    innerEarColor: rawOp?.innerEarColor || "Soft Pink",
    innerEarColorHex: resolveOpossumColorHex(rawOp?.innerEarColor || "Soft Pink", rawOp?.innerEarColorHex),
    skinTone: rawOp?.skinTone === "Dark" ? "Dark" : "Light",
    accessories: finalAccessories,
    hasJewellery: isFreeJack ? false : (finalJewellery || finalAccessories.length > 0),
    neckRibbonColor: finalRibbon,
    rides: 0,
    description:
      opts.explanation ||
      rawOp?.description ||
      "A dynamically synthesized open-source opossum companion.",
    vocalSource: rawOp?.vocalSource === "Local Synthesizer" ? "Local Synthesizer" : "Cloud Network Synthesis",
    animationStyle: rawOp?.animationStyle === "Dynamic Scurry" ? "Dynamic Scurry" : "Standard Opossum",
    bodyWidthInches:
      typeof rawOp?.bodyWidthInches === "number" ? rawOp.bodyWidthInches : computedBiometrics.bodyWidthInches,
    bodyLengthInches:
      typeof rawOp?.bodyLengthInches === "number" ? rawOp.bodyLengthInches : computedBiometrics.bodyLengthInches,
    headWidthInches:
      typeof rawOp?.headWidthInches === "number" ? rawOp.headWidthInches : computedBiometrics.headWidthInches,
    headHeightInches:
      typeof rawOp?.headHeightInches === "number" ? rawOp.headHeightInches : computedBiometrics.headHeightInches,
    shoulderHeightInches:
      typeof rawOp?.shoulderHeightInches === "number"
        ? rawOp.shoulderHeightInches
        : computedBiometrics.shoulderHeightInches
  });
}
