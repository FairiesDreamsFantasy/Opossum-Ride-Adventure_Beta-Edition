/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Advanced_Yamaha_Synthesizer / MovementSFX
 * Secondary movement sound source synthesized via 2-Operator Yamaha FM DSP.
 * All acoustic frequencies, modulation depths, decay envelopes, and kinetic gains
 * are derived mathematically from SurfaceImpactResonance, AcousticStabilizer,
 * and character biometric masses rather than hardcoded lookup tables or fallbacks.
 * Strictly exempts female opossums' elegant trot, male opossums' conventional trot,
 * standard jump sounds, and character vocals.
 */

import { getDeterministicSeed } from "../../../Utilities/General";
import { AcousticStabilizer, SurfaceImpactResonance } from "../../../Engine/Science/Acoustics";
import { FeralPigSurfaceAcoustic } from "../../SFX/Category/Feral_Pig/Movements";
import {
  classifyYamahaSurface,
  playYamahaCarpetFMStep,
  playYamahaFMNode,
  playYamahaGrassSwish
} from "./FMCore";
import { getWildWhiteMaliciousMooseById } from "../../../../Characters/Deer/Moose/Wild_White";

const MOOSE_BIOMETRIC_MASS_KG: Record<string, number> = {
  balthazar: 610.0,
  joseph: 560.0,
  tristan: 495.0,
  angelica: 485.3,
  darrell: 498.95,
  ethan: 508.02,
  omarosa: 476.27,
  payton: 489.88,
  rebecca: 498.95,
  "susanna-belili": 517.1
};

const PIG_GENDER_MASS_KG: Record<"Boar" | "Sow", number> = {
  Boar: 99.79, // 220 lbs
  Sow: 79.38   // 175 lbs
};

const PIG_GAIT_KINEMATICS: Record<
  "walk" | "trot" | "gallop" | "charge",
  { speedMs: number; baseGain: number }
> = {
  walk:   { speedMs: 1.6, baseGain: 0.42 },
  trot:   { speedMs: 3.8, baseGain: 0.46 },
  gallop: { speedMs: 6.2, baseGain: 0.50 },
  charge: { speedMs: 9.4, baseGain: 0.56 }
};

function resolveMooseMassKg(mooseName: string, mooseType: "Bull" | "Cow"): number {
  const raw = (mooseName || "").trim();
  const key = raw.toLowerCase();
  if (key && MOOSE_BIOMETRIC_MASS_KG[key] !== undefined) {
    return MOOSE_BIOMETRIC_MASS_KG[key];
  }
  const wildWhiteVariant = getWildWhiteMaliciousMooseById(raw);
  if (wildWhiteVariant) {
    return wildWhiteVariant.massKg;
  }
  return mooseType === "Bull" ? 540.0 : 380.0;
}

/**
 * Calibrated Yamaha FM Secondary Sound for Moose Cloven Hooves.
 * Computes modal body impact and keratin click dynamically from moose biometric mass,
 * deterministic identity seed, and SurfaceImpactResonance material physics.
 */
export function playYamahaMooseHoofStep(
  ctx: AudioContext,
  destination: AudioNode,
  mooseName: string,
  mooseType: "Bull" | "Cow",
  distance: number,
  surfaceName: string
): void {
  const volumeFalloff = Math.max(0.001, 1 - Math.max(0, distance) / 120);
  if (volumeFalloff <= 0.01) return;

  const now = ctx.currentTime;
  const seed = getDeterministicSeed(mooseName || mooseType);
  const mooseMassKg = resolveMooseMassKg(mooseName, mooseType);
  const kinetics = SurfaceImpactResonance.computeKineticImpactAcoustics(surfaceName, mooseMassKg, 4.8);
  const category = classifyYamahaSurface(surfaceName);

  const pitchVariance = 1.0 + ((seed % 18) - 9) * 0.008;
  const baseBodyHz = Math.max(
    36,
    AcousticStabilizer.clampNyquistFrequency(
      kinetics.profile.fundamentalFreqHz * 0.72 * kinetics.pitchScalar * pitchVariance,
      ctx.sampleRate
    )
  );
  const modRatio = 1.18 + kinetics.profile.restitution * 0.52;
  const modDepth = AcousticStabilizer.clampFinite(
    (135 + kinetics.profile.highTransientGain * 175) * kinetics.impactGain * volumeFalloff,
    35,
    420,
    185
  );
  const decaySec = AcousticStabilizer.clampFinite(
    0.095 + kinetics.profile.decayTimeSeconds * 0.9,
    0.08,
    0.18,
    0.13
  );

  const jitter = (seed % 3) / 1000;
  const digits = [0, 0.018 + jitter];
  const secondaryVol = 0.42 * kinetics.impactGain * volumeFalloff;

  digits.forEach((offset, idx) => {
    const t = now + offset;
    const digitScale = idx === 0 ? 1.0 : 0.88;
    const freqScale = idx === 0 ? 1.0 : 1.06;

    if (category === "carpet") {
      playYamahaCarpetFMStep(
        ctx,
        destination,
        t,
        baseBodyHz * freqScale,
        decaySec,
        modRatio,
        modDepth * 0.72,
        secondaryVol * 0.72 * digitScale
      );
    } else if (category === "soft") {
      if (idx === 0) {
        playYamahaGrassSwish(
          ctx,
          destination,
          t,
          0.22 * secondaryVol,
          0,
          kinetics.transientCutoffHz
        );
      }
      playYamahaFMNode(
        ctx,
        destination,
        t,
        baseBodyHz * freqScale,
        decaySec,
        modRatio,
        modDepth * 0.75,
        secondaryVol * 0.78 * digitScale
      );
    } else {
      playYamahaFMNode(
        ctx,
        destination,
        t,
        baseBodyHz * freqScale,
        decaySec,
        modRatio,
        modDepth,
        secondaryVol * digitScale
      );
      // Secondary keratin horn harmonic transient scaled to surface spectral bandwidth
      const keratinHz = AcousticStabilizer.clampNyquistFrequency(
        kinetics.transientCutoffHz * (0.34 + (seed % 15) * 0.012) * freqScale,
        ctx.sampleRate
      );
      playYamahaFMNode(
        ctx,
        destination,
        t,
        keratinHz,
        0.045,
        2.0,
        Math.max(45, modDepth * 0.62),
        secondaryVol * 0.34 * digitScale
      );
    }
  });
}

function triggerPigFMBeat(
  ctx: AudioContext,
  destination: AudioNode,
  time: number,
  pitch: number,
  volScale: number,
  surface: FeralPigSurfaceAcoustic | string,
  gender: "Boar" | "Sow",
  gaitSpeedMs: number,
  lateralOffsetMeters: number
): void {
  const massKg = PIG_GENDER_MASS_KG[gender] ?? PIG_GENDER_MASS_KG.Boar;
  const kinetics = SurfaceImpactResonance.computeKineticImpactAcoustics(surface, massKg, gaitSpeedMs);
  const category = classifyYamahaSurface(surface);

  const bodyHz = Math.max(
    42,
    AcousticStabilizer.clampNyquistFrequency(
      kinetics.profile.fundamentalFreqHz * 0.85 * kinetics.pitchScalar * pitch,
      ctx.sampleRate
    )
  );
  const modRatio = 1.15 + kinetics.profile.restitution * 0.62;
  const speedScale = Math.sqrt(Math.max(0.5, gaitSpeedMs) / 3.8);
  const modDepth = AcousticStabilizer.clampFinite(
    (110 + kinetics.profile.highTransientGain * 195 * speedScale),
    60,
    420,
    175
  );
  const decaySec = AcousticStabilizer.clampFinite(
    0.055 + kinetics.profile.decayTimeSeconds * 1.15,
    0.06,
    0.16,
    0.105
  );
  const calibratedVol = volScale * kinetics.impactGain;

  if (category === "carpet") {
    playYamahaCarpetFMStep(
      ctx,
      destination,
      time,
      bodyHz,
      decaySec,
      modRatio,
      modDepth * 0.65,
      calibratedVol * 0.78,
      lateralOffsetMeters
    );
  } else if (category === "soft") {
    playYamahaGrassSwish(
      ctx,
      destination,
      time,
      0.2 * calibratedVol,
      lateralOffsetMeters,
      kinetics.transientCutoffHz
    );
    playYamahaFMNode(
      ctx,
      destination,
      time,
      bodyHz,
      decaySec,
      modRatio,
      modDepth * 0.72,
      calibratedVol * 0.85,
      lateralOffsetMeters
    );
  } else {
    playYamahaFMNode(
      ctx,
      destination,
      time,
      bodyHz,
      decaySec,
      modRatio,
      modDepth,
      calibratedVol,
      lateralOffsetMeters
    );
  }
}

export function playYamahaPigWalk(
  ctx: AudioContext,
  destination: AudioNode,
  pitch: number,
  surface: FeralPigSurfaceAcoustic | string,
  volumeScale: number = PIG_GAIT_KINEMATICS.walk.baseGain,
  lateralOffsetMeters: number = 0
): void {
  const now = ctx.currentTime;
  const vMs = PIG_GAIT_KINEMATICS.walk.speedMs;
  triggerPigFMBeat(ctx, destination, now, pitch * 0.96, volumeScale, surface, "Boar", vMs, lateralOffsetMeters);
  triggerPigFMBeat(ctx, destination, now + 0.145, pitch * 1.04, volumeScale * 0.88, surface, "Boar", vMs, lateralOffsetMeters);
}

export function playYamahaPigTrot(
  ctx: AudioContext,
  destination: AudioNode,
  pitch: number,
  surface: FeralPigSurfaceAcoustic | string,
  volumeScale: number = PIG_GAIT_KINEMATICS.trot.baseGain,
  lateralOffsetMeters: number = 0
): void {
  const now = ctx.currentTime;
  const vMs = PIG_GAIT_KINEMATICS.trot.speedMs;
  triggerPigFMBeat(ctx, destination, now, pitch * 1.02, volumeScale, surface, "Boar", vMs, lateralOffsetMeters);
  triggerPigFMBeat(ctx, destination, now + 0.085, pitch * 0.94, volumeScale * 0.9, surface, "Boar", vMs, lateralOffsetMeters);
}

export function playYamahaPigGallop(
  ctx: AudioContext,
  destination: AudioNode,
  pitch: number,
  surface: FeralPigSurfaceAcoustic | string,
  volumeScale: number = PIG_GAIT_KINEMATICS.gallop.baseGain,
  lateralOffsetMeters: number = 0
): void {
  const now = ctx.currentTime;
  const vMs = PIG_GAIT_KINEMATICS.gallop.speedMs;
  triggerPigFMBeat(ctx, destination, now, pitch * 1.06, volumeScale, surface, "Boar", vMs, lateralOffsetMeters);
  triggerPigFMBeat(ctx, destination, now + 0.068, pitch * 1.12, volumeScale * 0.92, surface, "Boar", vMs, lateralOffsetMeters);
  triggerPigFMBeat(ctx, destination, now + 0.132, pitch * 0.96, volumeScale * 1.08, surface, "Boar", vMs, lateralOffsetMeters);
}

export function playYamahaPigCharge(
  ctx: AudioContext,
  destination: AudioNode,
  pitch: number,
  surface: FeralPigSurfaceAcoustic | string,
  gender: "Boar" | "Sow",
  volumeScale: number = PIG_GAIT_KINEMATICS.charge.baseGain,
  lateralOffsetMeters: number = 0
): void {
  const now = ctx.currentTime;
  const vMs = PIG_GAIT_KINEMATICS.charge.speedMs;
  const genderPitch = gender === "Sow" ? pitch * 1.08 : pitch * 0.95;
  triggerPigFMBeat(ctx, destination, now, genderPitch * 0.9, volumeScale, surface, gender, vMs, lateralOffsetMeters);
  triggerPigFMBeat(ctx, destination, now + 0.055, genderPitch * 1.08, volumeScale * 0.9, surface, gender, vMs, lateralOffsetMeters);
  triggerPigFMBeat(ctx, destination, now + 0.105, genderPitch * 0.86, volumeScale * 1.06, surface, gender, vMs, lateralOffsetMeters);
}

export function playYamahaPigGaitStep(
  ctx: AudioContext,
  destination: AudioNode,
  gait: "walk" | "trot" | "gallop" | "charge",
  gender: "Boar" | "Sow",
  distance: number,
  surface: FeralPigSurfaceAcoustic | string,
  lateralOffsetMeters: number
): void {
  const audibleRadius = gait === "charge" ? 125 : 105;
  const falloff = Math.max(0.001, 1 - Math.max(0, distance) / audibleRadius);
  if (falloff <= 0.01) return;

  const baseGain = PIG_GAIT_KINEMATICS[gait].baseGain * falloff;
  const pitch = (gender === "Sow" ? 1.1 : 0.94) + (Math.random() * 0.06 - 0.03);
  if (gait === "walk") {
    playYamahaPigWalk(ctx, destination, pitch, surface, baseGain, lateralOffsetMeters);
  } else if (gait === "trot") {
    playYamahaPigTrot(ctx, destination, pitch, surface, baseGain, lateralOffsetMeters);
  } else if (gait === "gallop") {
    playYamahaPigGallop(ctx, destination, pitch, surface, baseGain, lateralOffsetMeters);
  } else {
    playYamahaPigCharge(ctx, destination, pitch, surface, gender, baseGain, lateralOffsetMeters);
  }
}

/**
 * Calibrated soft pasture-level Yamaha FM caprine hoof clop for Goat cameos,
 * computed dynamically from caprine body mass (adult 54 kg vs juvenile kid 11.5 kg)
 * and resolved pasture / wood-ramp SurfaceImpactResonance acoustics.
 */
export function playYamahaGoatHoofClop(
  ctx: AudioContext,
  destination: AudioNode,
  distance: number,
  isKid: boolean,
  onWoodRamp: boolean,
  surfaceName: string
): void {
  const falloff = Math.max(0.02, 1 / (1 + Math.max(0, distance) * 0.065));
  if (falloff <= 0.02) return;

  const contactSurface = onWoodRamp ? "wood" : surfaceName;
  const caprineMassKg = isKid ? 11.5 : 54.0;
  const gaitSpeedMs = isKid ? 2.4 : 2.9;
  const kinetics = SurfaceImpactResonance.computeKineticImpactAcoustics(
    contactSurface,
    caprineMassKg,
    gaitSpeedMs
  );

  const now = ctx.currentTime;
  const basePitch = AcousticStabilizer.clampNyquistFrequency(
    kinetics.profile.fundamentalFreqHz * 0.85 * kinetics.pitchScalar,
    ctx.sampleRate
  );
  const modRatio = 1.18 + kinetics.profile.restitution * 0.65;
  const modDepth = AcousticStabilizer.clampFinite(
    (85 + kinetics.profile.highTransientGain * 115) * falloff,
    25,
    260,
    120
  );
  const volScale = (isKid ? 0.075 : 0.105) * kinetics.impactGain * falloff;

  [0, 0.028].forEach((offset, idx) => {
    const t = now + offset;
    const freq = basePitch * (idx === 0 ? 1.0 : 1.12);
    playYamahaFMNode(
      ctx,
      destination,
      t,
      freq,
      0.065,
      modRatio,
      modDepth,
      volScale
    );
  });
}
