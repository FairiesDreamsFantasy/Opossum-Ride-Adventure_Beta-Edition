/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OpossumCharacter } from "../types";
import { AIOpossum } from "../Characters/Opossums/AI-Generated/Types";
import { buildResolvedAIOpossumPalette } from "../Characters/Opossums/AI-Generated/ColorPalette";
import {
  enforceAIOpossumBiometrics,
  formatInchesToFeetAndInches
} from "../Characters/Opossums/AI-Generated/Biometrics";
import { DedicatedSFXSynthesizer } from "../System/Sound/SFX";

let sfxSynthesizer: DedicatedSFXSynthesizer | null = null;

/**
 * Converts a synthesized AI Opossum into a standard OpossumCharacter
 * for use within the game engine with authentic marsupial bio-acoustics,
 * enforced Jill/Jack biometric minimums, and dynamic proportions.
 */
export const convertAItoCharacter = (aiOp: AIOpossum): OpossumCharacter => {
  const clamped = enforceAIOpossumBiometrics(aiOp);
  const palette = buildResolvedAIOpossumPalette(clamped);
  const baseScale = clamped.size;

  const width = clamped.bodyWidthInches!;
  const length = clamped.bodyLengthInches!;
  const headWidth = clamped.headWidthInches!;
  const headHeight = clamped.headHeightInches!;
  const shoulderInches = clamped.shoulderHeightInches!;

  const hydratedAiData: AIOpossum = {
    ...clamped,
    colorHex: palette.coatHex,
    earColorHex: palette.earHex,
    innerEarColorHex: palette.innerEarHex,
    tailColorHex: palette.tailHex,
    noseColorHex: palette.noseHex,
    eyeColorHex: palette.eyeHex
  };

  const playChatterFn = (ctx: AudioContext, _isRetro: boolean, dest: AudioNode) => {
    if (!sfxSynthesizer) {
      sfxSynthesizer = new DedicatedSFXSynthesizer();
    }
    const sex = clamped.sex;
    const vocalSource = clamped.vocalSource || "Cloud Network Synthesis";
    if (sex === "Jill") {
      sfxSynthesizer.playCloudJillChatter(ctx, dest, baseScale, vocalSource);
    } else {
      sfxSynthesizer.playCloudJackGrunt(ctx, dest, baseScale, vocalSource);
    }
  };

  return {
    id: clamped.id,
    name: clamped.name,
    width,
    length,
    headWidth,
    headHeight,
    shoulderHeight: formatInchesToFeetAndInches(shoulderInches),
    color: clamped.color,
    eyeColor: clamped.eyeColor,
    noseColor: clamped.noseColor,
    tailColor: clamped.tailColor,
    earColor: clamped.earColor,
    innerEarColor: clamped.innerEarColor,
    gender: clamped.sex === "Jill" ? "Female" : "Male",
    sex: clamped.sex,
    size: baseScale,
    headOrientation: clamped.snoutLength ? `${clamped.snoutLength} Snout` : "Standard",
    description:
      clamped.description ||
      `A synthesized ${clamped.sex} opossum with a ${clamped.color} coat and ${clamped.vocalSource} vocal signature.`,
    isAI: true,
    isAIGenerated: true,
    aiData: hydratedAiData,
    playChatter: playChatterFn
  };
};

export default convertAItoCharacter;
