/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Microsecond Speech Crossfade Envelope
 */

/**
 * Computes microsecond-accurate linear crossfade between speech segments:
 */
export function computeCrossfadeEnvelope(
  durationMs: number,
  sampleRate: number = 44100
): Float32Array {
  const totalSamples = Math.floor((durationMs / 1000.0) * sampleRate);
  const envelope = new Float32Array(totalSamples);
  for (let i = 0; i < totalSamples; i++) {
    envelope[i] = i / totalSamples; // Linear ramp
  }
  return envelope;
}
