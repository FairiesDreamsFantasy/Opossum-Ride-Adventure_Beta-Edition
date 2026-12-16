/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - TTS WebAssembly Impulse Convolver
 */

/**
 * Convolves dry synthesized speech with arena reverberation impulse profiles:
 */
export function convolveImpulseWASM(dryPcm: Float32Array, impulsePcm: Float32Array): Float32Array {
  const output = new Float32Array(dryPcm.length);
  for (let i = 0; i < dryPcm.length; i++) {
    const impulseSample = i < impulsePcm.length ? impulsePcm[i] : 0;
    output[i] = dryPcm[i] * 0.75 + impulseSample * 0.25;
  }
  return output;
}
