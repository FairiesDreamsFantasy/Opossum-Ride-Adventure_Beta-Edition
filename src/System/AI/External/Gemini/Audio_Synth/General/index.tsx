import { SabineAcousticSynthesizer, SyntheticAmbientOptions } from "./SabineAcousticSynthesizer";

export { SabineAcousticSynthesizer };
export type { SyntheticAmbientOptions };

export const GeminiAudioSynthGeneral = {
  systemName: "Gemini Audio Synth General Subsystem",
  status: "Active",
  offlineSynthesisEngine: true,
  webAudioContextSupported: true,
  sampleRate: 44100,

  /**
   * Triggers a procedurally synthesized ambient scape based on the AI-generated level theme and acoustics.
   */
  triggerSyntheticAmbientScape(
    ctx: AudioContext,
    dest: AudioNode,
    theme: string,
    options?: SyntheticAmbientOptions
  ): void {
    console.log(`[Gemini Audio Synth] Triggering scientific ambient scape for theme: ${theme}`);
    SabineAcousticSynthesizer.triggerScape(ctx, dest, theme, options);
  },

  /**
   * Stops active synthetic ambient scape nodes gracefully with a linear fade-out.
   */
  stopSyntheticAmbientScape(ctx?: AudioContext | null): void {
    SabineAcousticSynthesizer.stopScape(ctx || undefined);
  }
};

export default GeminiAudioSynthGeneral;
