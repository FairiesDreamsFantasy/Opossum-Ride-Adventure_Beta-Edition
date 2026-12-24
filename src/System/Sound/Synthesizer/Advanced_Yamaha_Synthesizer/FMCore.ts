/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Advanced_Yamaha_Synthesizer / FMCore
 * Ported & calibrated from Poodle Ride Adventure's Yamaha 2-Operator FM synthesis architecture
 * as an additive secondary movement sound source for Opossum Ride Adventure.
 * Preserves female opossum elegant trot, male opossum conventional trot, standard jump sound, and character vocals untouched.
 */

import { SynthesizerMode } from "../../../../types";
import { SoundEngineStabilizer } from "../../Engine/AudioGraphStabilizer";
import { VoiceBudgetScheduler } from "../../Engine/PolyphonicVoiceScheduler";
import { AcousticStabilizer, SurfaceImpactResonance } from "../../../Engine/Science/Acoustics";

export type YamahaSurfaceCategory = "hard" | "carpet" | "soft";

export const SYNTHESIZER_MODE_STORAGE_KEY = "opossum_synth_mode";

let inMemorySynthesizerMode: SynthesizerMode | null = null;
let activeYamahaVoiceCount = 0;

export function getGlobalSynthesizerMode(): SynthesizerMode {
  if (inMemorySynthesizerMode !== null) {
    return inMemorySynthesizerMode;
  }
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const stored = window.localStorage.getItem(SYNTHESIZER_MODE_STORAGE_KEY);
      if (stored === "Classic" || stored === "Advanced") {
        inMemorySynthesizerMode = stored;
        return stored;
      }
    }
  } catch {
    // Storage access unavailable
  }
  inMemorySynthesizerMode = "Classic";
  return "Classic";
}

export function setGlobalSynthesizerMode(mode: SynthesizerMode): void {
  const safeMode: SynthesizerMode = mode === "Advanced" ? "Advanced" : "Classic";
  inMemorySynthesizerMode = safeMode;
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(SYNTHESIZER_MODE_STORAGE_KEY, safeMode);
    }
  } catch {
    // Ignore restricted storage errors
  }
}

export interface FMAlgorithmTopology {
  id: number;
  name: string;
  description: string;
  carriers: number[];
  modulators: number[];
}

export const YAMAHA_FM_ALGORITHMS: Record<number, FMAlgorithmTopology> = {
  0: {
    id: 0,
    name: "Serial Cascade",
    description: "2-stage or 3-stage serial modulation producing crisp resonant impacts.",
    carriers: [1],
    modulators: [2]
  },
  1: {
    id: 1,
    name: "Parallel Modulators",
    description: "Dual modulators summing phase shift into a shared carrier.",
    carriers: [1],
    modulators: [2, 3]
  },
  2: {
    id: 2,
    name: "Split Modulation",
    description: "Single modulator driving dual carrier voices for acoustic spread.",
    carriers: [1, 2],
    modulators: [3]
  },
  3: {
    id: 3,
    name: "Additive Dual Pair",
    description: "Independent dual carrier-modulator pairs combined additively.",
    carriers: [1, 3],
    modulators: [2, 4]
  }
};

/**
 * Computes theoretical FM sideband amplitudes via Bessel functions of the first kind J_n(beta).
 */
export function calculateYamahaFMSidebands(
  carrierFreq: number,
  modFreq: number,
  modulationIndex: number,
  maxOrder: number = 4
): { order: number; frequency: number; relativeAmplitude: number }[] {
  const sidebands: { order: number; frequency: number; relativeAmplitude: number }[] = [];
  const besselJ = (n: number, x: number): number => {
    let sum = 0;
    const xHalf = x / 2;
    for (let m = 0; m < 12; m++) {
      let denom = 1;
      for (let k = 1; k <= m; k++) denom *= k;
      for (let k = 1; k <= m + n; k++) denom *= k;
      const term = (Math.pow(-1, m) * Math.pow(xHalf, 2 * m + n)) / denom;
      sum += term;
      if (Math.abs(term) < 1e-7) break;
    }
    return sum;
  };

  for (let n = -maxOrder; n <= maxOrder; n++) {
    const f = carrierFreq + n * modFreq;
    if (f > 0 && f < 22050) {
      const jVal = besselJ(Math.abs(n), modulationIndex);
      const sign = n < 0 && Math.abs(n) % 2 === 1 ? -1 : 1;
      sidebands.push({
        order: n,
        frequency: f,
        relativeAmplitude: Math.abs(jVal * sign)
      });
    }
  }
  return sidebands;
}

/**
 * Scientific classification of any surface profile into Yamaha acoustic contact behavior
 * ("hard" high-restitution mineral/timber, "carpet" viscoelastic pile, "soft" damped organic/loose terrain).
 */
export function classifyYamahaSurface(surfaceName: string): YamahaSurfaceCategory {
  const normalized = surfaceName.trim().toLowerCase();
  const profile = SurfaceImpactResonance.getProfile(normalized);
  if (normalized.includes("carpet") || normalized.includes("rug") || profile.surfaceKey === "carpet") {
    return "carpet";
  }
  return profile.restitution >= 0.31 ? "hard" : "soft";
}

const yamahaNoiseBufferCache = new Map<string, AudioBuffer>();

function getCachedNoiseBuffer(ctx: AudioContext, key: string, durationSec: number): AudioBuffer {
  const fullKey = `${key}_${ctx.sampleRate}_${durationSec.toFixed(3)}`;
  const cached = yamahaNoiseBufferCache.get(fullKey);
  if (cached) return cached;

  const length = Math.max(64, Math.floor(ctx.sampleRate * durationSec));
  const buf = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  yamahaNoiseBufferCache.set(fullKey, buf);
  return buf;
}

function connectWithOptionalPan(
  ctx: AudioContext,
  node: AudioNode,
  destination: AudioNode,
  lateralOffsetMeters: number = 0
): void {
  if (Math.abs(lateralOffsetMeters) > 0.01 && typeof ctx.createStereoPanner === "function") {
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(Math.max(-0.95, Math.min(0.95, lateralOffsetMeters / 12)), ctx.currentTime);
    node.connect(panner);
    panner.connect(destination);
  } else {
    node.connect(destination);
  }
}

function trackYamahaVoiceLifecycle(osc: AudioScheduledSourceNode, endTimeSec: number): void {
  activeYamahaVoiceCount++;
  const decrement = () => {
    activeYamahaVoiceCount = Math.max(0, activeYamahaVoiceCount - 1);
  };
  osc.onended = decrement;
  if (!Number.isFinite(endTimeSec)) decrement();
}

/**
 * Core Yamaha 2-Operator FM Sound Synthesis Node
 * Carrier sine modulated in frequency by modulator sine with exponential modulation index decay
 * and dynamic polyphonic voice scaling.
 */
export function playYamahaFMNode(
  ctx: AudioContext,
  destination: AudioNode,
  time: number,
  freq: number,
  duration: number,
  modRatio: number,
  modDepth: number,
  volScale: number = 1.0,
  lateralOffsetMeters: number = 0
): void {
  const safeTime = SoundEngineStabilizer.sanitizeScheduleTime(time, ctx.currentTime);
  const safeDur = SoundEngineStabilizer.sanitizeAudioParam(duration, 0.02, 2.0, duration);
  const safeCarrierHz = AcousticStabilizer.clampNyquistFrequency(freq, ctx.sampleRate);
  const safeModHz = AcousticStabilizer.clampNyquistFrequency(safeCarrierHz * SoundEngineStabilizer.sanitizeAudioParam(modRatio, 0.1, 16, modRatio), ctx.sampleRate);
  const safeDepth = SoundEngineStabilizer.sanitizeAudioParam(modDepth, 0.5, 4500, modDepth);

  const polyScale = VoiceBudgetScheduler.computePolyphonicGainScale(Math.max(1, activeYamahaVoiceCount + 1));
  const safeVol = AcousticStabilizer.applySoftKneeLimiter(
    SoundEngineStabilizer.clampAudioGain(0.3 * volScale * polyScale, 1.25)
  );

  if (safeVol <= 0.0005) return;

  const carrier = ctx.createOscillator();
  const carrierGain = ctx.createGain();
  const modulator = ctx.createOscillator();
  const modulatorGain = ctx.createGain();

  carrier.type = "sine";
  modulator.type = "sine";

  carrier.frequency.setValueAtTime(safeCarrierHz, safeTime);
  modulator.frequency.setValueAtTime(safeModHz, safeTime);

  modulatorGain.gain.setValueAtTime(safeDepth, safeTime);
  modulatorGain.gain.exponentialRampToValueAtTime(0.01, safeTime + safeDur);

  modulator.connect(modulatorGain);
  modulatorGain.connect(carrier.frequency);
  carrier.connect(carrierGain);
  connectWithOptionalPan(ctx, carrierGain, destination, lateralOffsetMeters);

  carrierGain.gain.setValueAtTime(0.0001, safeTime);
  carrierGain.gain.linearRampToValueAtTime(safeVol, safeTime + 0.01);
  carrierGain.gain.exponentialRampToValueAtTime(0.0008, safeTime + safeDur);

  const stopTime = safeTime + safeDur + 0.01;
  trackYamahaVoiceLifecycle(carrier, stopTime);
  modulator.start(safeTime);
  carrier.start(safeTime);
  modulator.stop(stopTime);
  carrier.stop(stopTime);
}

/**
 * Viscoelastic indoor carpet/rug contact from Poodle Ride Adventure's CarpetAcoustics module.
 */
export function playYamahaCarpetStep(
  ctx: AudioContext,
  destination: AudioNode,
  startTime: number,
  volume: number,
  freq: number,
  duration: number = 0.085,
  lateralOffsetMeters: number = 0
): void {
  const safeStart = SoundEngineStabilizer.sanitizeScheduleTime(startTime, ctx.currentTime);
  const safeDur = Math.max(0.05, Math.min(0.18, duration));
  const safeFreq = Math.max(28, Math.min(90, freq * 0.86));
  const safeVol = AcousticStabilizer.applySoftKneeLimiter(SoundEngineStabilizer.clampAudioGain(volume, 1.0));

  const osc = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(safeFreq, safeStart);
  osc.frequency.exponentialRampToValueAtTime(Math.max(22, safeFreq * 0.5), safeStart + safeDur);

  thumpGain.gain.setValueAtTime(0.001, safeStart);
  thumpGain.gain.linearRampToValueAtTime(Math.max(0.002, safeVol * 0.62), safeStart + 0.006);
  thumpGain.gain.exponentialRampToValueAtTime(0.0008, safeStart + safeDur);

  osc.connect(thumpGain);
  connectWithOptionalPan(ctx, thumpGain, destination, lateralOffsetMeters);
  osc.start(safeStart);
  osc.stop(safeStart + safeDur + 0.005);

  const noiseDur = Math.min(0.085, safeDur * 0.85);
  const noise = ctx.createBufferSource();
  noise.buffer = getCachedNoiseBuffer(ctx, "yamaha_carpet", noiseDur);

  const lpFilter = ctx.createBiquadFilter();
  lpFilter.type = "lowpass";
  lpFilter.frequency.setValueAtTime(290, safeStart);
  lpFilter.frequency.exponentialRampToValueAtTime(140, safeStart + noiseDur);
  lpFilter.Q.setValueAtTime(0.65, safeStart);

  const pileGain = ctx.createGain();
  pileGain.gain.setValueAtTime(0.0005, safeStart);
  pileGain.gain.linearRampToValueAtTime(Math.max(0.001, safeVol * 0.16), safeStart + 0.007);
  pileGain.gain.exponentialRampToValueAtTime(0.0005, safeStart + noiseDur);

  noise.connect(lpFilter);
  lpFilter.connect(pileGain);
  connectWithOptionalPan(ctx, pileGain, destination, lateralOffsetMeters);
  noise.start(safeStart);
  noise.stop(safeStart + noiseDur + 0.005);
}

/**
 * Low-index damped FM carpet pile compression layered with matte textile brush.
 */
export function playYamahaCarpetFMStep(
  ctx: AudioContext,
  destination: AudioNode,
  time: number,
  freq: number,
  duration: number,
  modRatio: number,
  modDepth: number,
  volScale: number = 0.65,
  lateralOffsetMeters: number = 0
): void {
  playYamahaFMNode(
    ctx,
    destination,
    time,
    Math.max(32, freq * 0.86),
    Math.min(0.16, duration),
    modRatio,
    modDepth * 0.24,
    volScale * 0.68,
    lateralOffsetMeters
  );
  playYamahaCarpetStep(ctx, destination, time, 0.28 * volScale, freq, Math.min(0.11, duration * 0.6), lateralOffsetMeters);
}

/**
 * Dynamic soft terrain / foliage swish calibrated from resolved surface transient bandwidth.
 */
export function playYamahaGrassSwish(
  ctx: AudioContext,
  destination: AudioNode,
  time: number,
  vol: number,
  lateralOffsetMeters: number = 0,
  transientStartHz: number = 1500
): void {
  const safeTime = SoundEngineStabilizer.sanitizeScheduleTime(time, ctx.currentTime);
  const safeVol = AcousticStabilizer.applySoftKneeLimiter(SoundEngineStabilizer.clampAudioGain(vol * 0.5, 0.85));
  if (safeVol <= 0.0005) return;

  const startCutoff = AcousticStabilizer.clampNyquistFrequency(transientStartHz, ctx.sampleRate);
  const endCutoff = AcousticStabilizer.clampNyquistFrequency(Math.max(240, startCutoff * 0.53), ctx.sampleRate);

  const noise = ctx.createBufferSource();
  noise.buffer = getCachedNoiseBuffer(ctx, "yamaha_grass_swish", 0.15);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(startCutoff, safeTime);
  filter.frequency.exponentialRampToValueAtTime(endCutoff, safeTime + 0.1);
  filter.Q.setValueAtTime(1.4, safeTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(safeVol, safeTime);
  gain.gain.exponentialRampToValueAtTime(0.001, safeTime + 0.15);

  noise.connect(filter);
  filter.connect(gain);
  connectWithOptionalPan(ctx, gain, destination, lateralOffsetMeters);
  noise.start(safeTime);
  noise.stop(safeTime + 0.155);
}
