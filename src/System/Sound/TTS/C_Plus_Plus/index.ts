/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Phoneme Timing & Vocal Formant Kernel
 * C / C++ Microsecond Speech Synthesis Bridge
 */

import { TTS_FORMANT_STANDARD, synthesizeFormants } from "./FormantSynthesizer";
import { computeCrossfadeEnvelope } from "./CrossfadeEnvelope";

export type { IPhonemeSegment } from "./Types";
export { TTS_FORMANT_STANDARD, synthesizeFormants } from "./FormantSynthesizer";
export { computeCrossfadeEnvelope } from "./CrossfadeEnvelope";

export const TTSPhonemeKernelCPP = {
  standard: TTS_FORMANT_STANDARD,
  synthesizeFormants,
  computeCrossfadeEnvelope
};

export default TTSPhonemeKernelCPP;
