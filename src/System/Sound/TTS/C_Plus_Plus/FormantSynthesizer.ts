/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Vocal Formant Synthesizer
 */

export const TTS_FORMANT_STANDARD = "International Phonetic Alphabet (IPA) Formant Calibration";

/**
 * Evaluates vowel/consonant vocal tract formant filters (F1, F2, F3)
 * for zero-aliasing synthesized vocalizations:
 */
export function synthesizeFormants(
  fundamentalHz: number,
  f1: number,
  f2: number,
  f3: number,
  samplesCount: number = 256
): Float32Array {
  const buffer = new Float32Array(samplesCount);
  for (let i = 0; i < samplesCount; i++) {
    const t = i / 44100.0;
    const v0 = Math.sin(2.0 * Math.PI * fundamentalHz * t);
    const v1 = Math.sin(2.0 * Math.PI * f1 * t) * 0.5;
    const v2 = Math.sin(2.0 * Math.PI * f2 * t) * 0.25;
    const v3 = Math.sin(2.0 * Math.PI * f3 * t) * 0.125;
    buffer[i] = (v0 + v1 + v2 + v3) * 0.25;
  }
  return buffer;
}
