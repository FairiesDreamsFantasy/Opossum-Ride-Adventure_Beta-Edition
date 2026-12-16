/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ANIMAL_NARRATIVE_COOLDOWN_MS, ttsRuntimeState } from "./TTSState";
import { speakWords } from "./WebSpeechEngine";

/**
 * Checks if animal/opponent narrative TTS is currently allowed by the 8-10 second cooldown timer.
 */
export function canSpeakAnimalNarrative(): boolean {
  return Date.now() - ttsRuntimeState.lastAnimalNarrativeTime >= ANIMAL_NARRATIVE_COOLDOWN_MS;
}

/**
 * Marks that an animal/opponent narrative announcement has been spoken to reset the 8-10 second timer.
 */
export function recordAnimalNarrativeSpoken(): void {
  ttsRuntimeState.lastAnimalNarrativeTime = Date.now();
}

/**
 * Speaks an animal or opponent narrative safely with an 8 to 10-second cooldown gate.
 * Returns true if spoken, false if blocked by cooldown.
 */
export function speakAnimalNarrative(words: string, interrupt = false): boolean {
  if (!canSpeakAnimalNarrative()) {
    return false;
  }
  recordAnimalNarrativeSpoken();
  speakWords(words, interrupt);
  return true;
}
