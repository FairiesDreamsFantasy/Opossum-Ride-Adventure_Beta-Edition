/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Offline Web Audio API Synthesizer for Tristan Moose
 * Synthesizes an oversized yearling bull bellow and polished gold-hoof clack.
 */
export class TristanSoundSynthesizer {
  private ctx: AudioContext | null = null;

  constructor(audioContext?: AudioContext) {
    if (audioContext) {
      this.ctx = audioContext;
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtxClass) return null;
      this.ctx = new AudioCtxClass();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playYearlingBullBellow(): { baseFreqHz: number; durationSec: number } {
    const ctx = this.getContext();
    if (!ctx) return { baseFreqHz: 128, durationSec: 0.72 };
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    harmonic.type = "triangle";

    // Yearling bull pitch slightly brighter than full mature bull (128 Hz -> 74 Hz)
    osc.frequency.setValueAtTime(128, now);
    osc.frequency.exponentialRampToValueAtTime(74, now + 0.72);

    harmonic.frequency.setValueAtTime(192, now);
    harmonic.frequency.exponentialRampToValueAtTime(111, now + 0.72);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(920, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);

    osc.connect(filter);
    harmonic.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.72);
    harmonic.stop(now + 0.72);

    return { baseFreqHz: 128, durationSec: 0.72 };
  }

  public playGoldHoofStep(): { resonantFreqHz: number; durationSec: number } {
    const ctx = this.getContext();
    if (!ctx) return { resonantFreqHz: 240, durationSec: 0.11 };
    const now = ctx.currentTime;

    const thud = ctx.createOscillator();
    const goldRim = ctx.createOscillator();
    const gain = ctx.createGain();

    thud.type = "triangle";
    goldRim.type = "sine";

    thud.frequency.setValueAtTime(96, now);
    thud.frequency.exponentialRampToValueAtTime(40, now + 0.11);

    goldRim.frequency.setValueAtTime(240, now);
    goldRim.frequency.exponentialRampToValueAtTime(135, now + 0.09);

    gain.gain.setValueAtTime(0.26, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    thud.connect(gain);
    goldRim.connect(gain);
    gain.connect(ctx.destination);

    thud.start(now);
    goldRim.start(now);
    thud.stop(now + 0.11);
    goldRim.stop(now + 0.11);

    return { resonantFreqHz: 240, durationSec: 0.11 };
  }
}

export const tristanSoundSynthesizer = new TristanSoundSynthesizer();
