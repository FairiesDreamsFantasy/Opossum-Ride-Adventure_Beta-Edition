/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ActiveTtsVoice {
  nodes: (OscillatorNode | GainNode)[];
  endTime: number;
}

export const ANIMAL_NARRATIVE_COOLDOWN_MS = 9000; // 9.0 seconds cooldown (within the 8-10 second window)
export const RECENT_UTTERANCE_TTL_MS = 3000;
export const UTTERANCE_CACHE_MAX_SIZE = 200;
export const UTTERANCE_CACHE_PRUNE_MS = 10000;
export const GLOBAL_VOICE_SPACING_MS = 300;
export const CANCEL_THRASH_GUARD_MS = 250;
export const CANCEL_GAP_DELAY_MS = 50;
export const MAX_ACTIVE_TTS_VOICES = 32;

export const ttsRuntimeState = {
  speechEnabled: true,
  recentUtterances: {} as Record<string, number>,
  lastSpokenTime: 0,
  lastCancelTime: 0,
  lastAnimalNarrativeTime: 0,
  speechSequenceId: 0,
  activeSpeechTimer: null as ReturnType<typeof setTimeout> | null,
  activeTtsAbortController: null as AbortController | null,
  activeCloudAudio: null as HTMLAudioElement | null,
  activeCloudAudioUrl: null as string | null,
  pendingNonInterruptQueue: [] as string[],
  activeTtsVoices: [] as ActiveTtsVoice[],
  genericCrashSoundState: false,
  interruptListenerRegistered: false
};

export function isSpeechEnabled(): boolean {
  return ttsRuntimeState.speechEnabled;
}

export function isGenericCrashSoundEnabled(): boolean {
  return ttsRuntimeState.genericCrashSoundState;
}

export function setGenericCrashSoundEnabled(enabled: boolean): void {
  ttsRuntimeState.genericCrashSoundState = enabled;
}
