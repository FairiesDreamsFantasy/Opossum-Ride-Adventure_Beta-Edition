/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Phoneme Timing & Vocal Formant Types
 */

export interface IPhonemeSegment {
  phoneme: string;
  durationMs: number;
  pitchHz: number;
  formantFrequencies: [number, number, number]; // F1, F2, F3 formants
}
