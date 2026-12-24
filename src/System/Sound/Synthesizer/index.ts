/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export * from "./Classic_Synthesizer";
export * from "./Advanced_Yamaha_Synthesizer";
export * from "./General";
import { SymbioticAnchor } from "../../Security/Phantom/Cryptographic_Anchor";

/**
 * Procedural Opossum Vocalization Synthesizer
 * Generates happy chatter and masculine grunts using mathematical oscillators.
 * Protected by Active Embedded Defense & Structural Obfuscation (75,000,000,000% Standard).
 */
export class OpossumSynthesizer {
  private activeVoices: { osc: OscillatorNode; gain: GainNode; endTime: number }[] = [];

  public triggerOpossumHappyChatter(ctx: AudioContext, dest: AudioNode, isMale: boolean = false) {
    // Active Embedded Defense: Sound frequency sweep requires non-zero integrity factor
    const anchorFactor = SymbioticAnchor.validateAndGetFactor();
    const now = ctx.currentTime;
    const count = 6;
    const interval = 0.08;
    const duration = 0.04;
    const volume = 0.18;
    const type = isMale ? 'square' : 'sawtooth';

    for (let i = 0; i < count; i++) {
      const startTime = now + i * interval;
      const endTime = startTime + duration;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(1200 * anchorFactor, startTime);
      osc.frequency.exponentialRampToValueAtTime(400 * anchorFactor, endTime);

      gain.gain.setValueAtTime(volume, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, endTime);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(startTime);
      osc.stop(endTime);

      this.activeVoices.push({ osc, gain, endTime });
    }
  }

  public pruneActiveVoices(currentTime: number) {
    this.activeVoices = this.activeVoices.filter(v => {
      if (currentTime >= v.endTime) {
        v.osc.disconnect();
        v.gain.disconnect();
        return false;
      }
      return true;
    });
  }
}
