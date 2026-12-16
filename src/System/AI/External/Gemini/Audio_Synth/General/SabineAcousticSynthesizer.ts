/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Sabine & Helmholtz Web Audio Acoustic Synthesizer
 * Generates dynamic, high-fidelity ambient soundscapes based on Gemini geophysical parameters.
 */

export interface SyntheticAmbientOptions {
  windSpeed?: number;
  helmholtzHz?: number;
  reverbDecaySec?: number;
  absorptionAlpha?: number;
  biome?: string;
  theme?: string;
}

interface ActiveAudioNodeHandle {
  stop: (time: number) => void;
  disconnect: () => void;
}

export class SabineAcousticSynthesizer {
  private static activeNodes: ActiveAudioNodeHandle[] = [];
  private static masterGainNode: GainNode | null = null;
  private static cleanupTimers: Set<ReturnType<typeof setTimeout>> = new Set();
  private static scapeGeneration: number = 0;

  private static computeDeterministicHelmholtzHz(theme: string, biome?: string): number {
    const seedInput = `${theme || "ai_gen"}|${biome || ""}`;
    let hash = 2166136261 >>> 0;
    for (let i = 0; i < seedInput.length; i += 1) {
      hash ^= seedInput.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return 54 + (hash % 95); // Audible fundamental range: 54 Hz - 148 Hz
  }

  public static triggerScape(
    ctx: AudioContext,
    dest: AudioNode,
    theme: string,
    options?: SyntheticAmbientOptions
  ): void {
    this.stopScape(ctx);

    if (ctx.state === "closed") return;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const generation = this.scapeGeneration;
    const now = ctx.currentTime;

    const targetWind =
      typeof options?.windSpeed === "number" && Number.isFinite(options.windSpeed)
        ? Math.max(0.25, Math.min(25, options.windSpeed))
        : 3.2;

    const rawHelmholtz = options?.helmholtzHz;
    const targetHelmholtz =
      typeof rawHelmholtz === "number" && Number.isFinite(rawHelmholtz) && rawHelmholtz >= 28 && rawHelmholtz <= 440
        ? rawHelmholtz
        : this.computeDeterministicHelmholtzHz(options?.theme || theme, options?.biome);

    const targetReverb =
      typeof options?.reverbDecaySec === "number" && Number.isFinite(options.reverbDecaySec)
        ? Math.max(0.15, Math.min(6.0, options.reverbDecaySec))
        : 1.25;

    const targetAlpha =
      typeof options?.absorptionAlpha === "number" && Number.isFinite(options.absorptionAlpha)
        ? Math.max(0.02, Math.min(0.98, options.absorptionAlpha))
        : 0.25;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.24, now + 1.4);
    masterGain.connect(dest);
    this.masterGainNode = masterGain;

    // 1. Helmholtz Resonator Fundamental Drone (warm lowpass preserves LFO pitch drift)
    const droneOsc = ctx.createOscillator();
    droneOsc.type = "sine";
    droneOsc.frequency.setValueAtTime(targetHelmholtz, now);

    const droneLowpass = ctx.createBiquadFilter();
    droneLowpass.type = "lowpass";
    droneLowpass.frequency.setValueAtTime(Math.max(260, targetHelmholtz * 3.5), now);
    droneLowpass.Q.setValueAtTime(Math.min(2.2, 0.7 + targetReverb * 0.35), now);

    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.22, now);

    droneOsc.connect(droneLowpass);
    droneLowpass.connect(droneGain);
    droneGain.connect(masterGain);
    droneOsc.start(now);

    this.activeNodes.push({
      stop: (t) => {
        try { droneOsc.stop(t); } catch {}
      },
      disconnect: () => {
        try { droneOsc.disconnect(); } catch {}
        try { droneLowpass.disconnect(); } catch {}
        try { droneGain.disconnect(); } catch {}
      }
    });

    // 2. Chamber Harmonic Overtone (weighted by Sabine reflection factor 1 - alpha)
    const harmonicRatio = targetReverb > 1.8 ? 1.5 : 2.0;
    const overtoneOsc = ctx.createOscillator();
    overtoneOsc.type = "triangle";
    overtoneOsc.frequency.setValueAtTime(targetHelmholtz * harmonicRatio, now);

    const overtoneFilter = ctx.createBiquadFilter();
    overtoneFilter.type = "lowpass";
    overtoneFilter.frequency.setValueAtTime(Math.max(420, targetHelmholtz * 4.5), now);
    overtoneFilter.Q.setValueAtTime(0.85, now);

    const overtoneGain = ctx.createGain();
    const reflectionWeight = Math.max(0.025, Math.min(0.11, (1.0 - targetAlpha) * 0.13));
    overtoneGain.gain.setValueAtTime(reflectionWeight, now);

    overtoneOsc.connect(overtoneFilter);
    overtoneFilter.connect(overtoneGain);
    overtoneGain.connect(masterGain);
    overtoneOsc.start(now);

    this.activeNodes.push({
      stop: (t) => {
        try { overtoneOsc.stop(t); } catch {}
      },
      disconnect: () => {
        try { overtoneOsc.disconnect(); } catch {}
        try { overtoneFilter.disconnect(); } catch {}
        try { overtoneGain.disconnect(); } catch {}
      }
    });

    // 3. Atmospheric Barometric Drift LFO modulating Helmholtz pitch gently
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const overtoneLfoGain = ctx.createGain();
    lfo.type = "sine";
    const lfoFreq = 0.08 + Math.min(0.18, targetWind * 0.015);
    const lfoDepthHz = Math.min(12.0, 3.5 + targetWind * 1.4);
    lfo.frequency.setValueAtTime(lfoFreq, now);
    lfoGain.gain.setValueAtTime(lfoDepthHz, now);
    overtoneLfoGain.gain.setValueAtTime(lfoDepthHz * 0.5, now);

    lfo.connect(lfoGain);
    lfoGain.connect(droneOsc.frequency);
    lfo.connect(overtoneLfoGain);
    overtoneLfoGain.connect(overtoneOsc.frequency);
    lfo.start(now);

    this.activeNodes.push({
      stop: (t) => {
        try { lfo.stop(t); } catch {}
      },
      disconnect: () => {
        try { lfo.disconnect(); } catch {}
        try { lfoGain.disconnect(); } catch {}
        try { overtoneLfoGain.disconnect(); } catch {}
      }
    });

    // 4. Pink Noise Wind Texture (Paul Kellet 1/f filter + gust modulation)
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * 2));
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      const sample = (b0 + b1 + b2 + white * 0.5362) * 0.24;
      data[i] = Math.max(-0.95, Math.min(0.95, sample));
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = "lowpass";
    const biomeText = (options?.biome || "").toLowerCase();
    const biomeCutoffBoost = biomeText.includes("alpine") || biomeText.includes("ridge") ? 220 : biomeText.includes("rainforest") ? -60 : 0;
    const baseCutoff = Math.max(220, Math.min(2200, 260 + targetWind * 145 + biomeCutoffBoost));
    windFilter.frequency.setValueAtTime(baseCutoff, now);
    windFilter.Q.setValueAtTime(1.1, now);

    const windGustLfo = ctx.createOscillator();
    const windGustGain = ctx.createGain();
    windGustLfo.type = "sine";
    windGustLfo.frequency.setValueAtTime(0.11 + Math.min(0.15, targetWind * 0.01), now);
    windGustGain.gain.setValueAtTime(Math.min(260, 70 + targetWind * 25), now);
    windGustLfo.connect(windGustGain);
    windGustGain.connect(windFilter.frequency);
    windGustLfo.start(now);

    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(Math.min(0.34, 0.075 + targetWind * 0.032), now);

    noiseSource.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(masterGain);
    noiseSource.start(now);

    if (generation !== this.scapeGeneration) {
      // Defensive guard if interrupted synchronously
      return;
    }

    this.activeNodes.push({
      stop: (t) => {
        try { noiseSource.stop(t); } catch {}
        try { windGustLfo.stop(t); } catch {}
      },
      disconnect: () => {
        try { noiseSource.disconnect(); } catch {}
        try { windGustLfo.disconnect(); } catch {}
        try { windGustGain.disconnect(); } catch {}
        try { windFilter.disconnect(); } catch {}
        try { windGain.disconnect(); } catch {}
      }
    });
  }

  public static stopScape(ctx?: AudioContext): void {
    this.scapeGeneration += 1;

    // Snapshot nodes & gain BEFORE clearing static state so delayed disconnect NEVER kills newer scapes!
    const nodesToStop = this.activeNodes;
    const gainToStop = this.masterGainNode;
    this.activeNodes = [];
    this.masterGainNode = null;

    if (nodesToStop.length === 0 && !gainToStop) {
      return;
    }

    const fadeDuration = 0.45;
    if (gainToStop && ctx && ctx.state !== "closed") {
      try {
        const now = ctx.currentTime;
        gainToStop.gain.cancelScheduledValues(now);
        gainToStop.gain.setValueAtTime(Math.max(0.0001, gainToStop.gain.value), now);
        gainToStop.gain.linearRampToValueAtTime(0.0001, now + fadeDuration);
      } catch {}
    }

    const stopTime = ctx && ctx.state !== "closed" ? ctx.currentTime + fadeDuration : 0;
    for (const node of nodesToStop) {
      try { node.stop(stopTime); } catch {}
    }

    const timer = setTimeout(() => {
      this.cleanupTimers.delete(timer);
      for (const node of nodesToStop) {
        try { node.disconnect(); } catch {}
      }
      if (gainToStop) {
        try { gainToStop.disconnect(); } catch {}
      }
    }, (fadeDuration + 0.1) * 1000);
    this.cleanupTimers.add(timer);
  }
}
