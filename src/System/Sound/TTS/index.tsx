/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Scientific Text-To-Speech (TTS) and Procedural Audio Subsystem.
 * Standardizes beautiful, resource-conserving, offline-friendly sound announcements.
 */

export { getSharedAudioContext } from "./AudioContextSingleton";
export {
  ANIMAL_NARRATIVE_COOLDOWN_MS,
  isSpeechEnabled,
  isGenericCrashSoundEnabled,
  setGenericCrashSoundEnabled
} from "./TTSState";
export type { ActiveTtsVoice } from "./TTSState";
export {
  base64WavToObjectUrl,
  cleanupActiveCloudAudio,
  cancelPendingSpeechPipeline,
  isCloudChannelBusy
} from "./CloudAudioPipeline";
export {
  drainNextQueuedSpeech,
  speakWithWebSpeech,
  dispatchSingleChannelSpeech,
  speakWords,
  setSpeechEnabled,
  stopSpeaking,
  registerSpeechInterruptShortcut
} from "./WebSpeechEngine";
export {
  canSpeakAnimalNarrative,
  recordAnimalNarrativeSpoken,
  speakAnimalNarrative
} from "./AnimalNarrativeGate";
export {
  pruneTtsVoices,
  enforceTtsVoiceLimit,
  playProceduralSound
} from "./ProceduralSoundPool";

export { TTSPhonemeKernelCPP } from "./C_Plus_Plus";
export { TTSWasmBufferRouter } from "./Web_Assembly";
