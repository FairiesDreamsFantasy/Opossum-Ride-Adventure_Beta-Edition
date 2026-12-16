/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  CANCEL_GAP_DELAY_MS,
  CANCEL_THRASH_GUARD_MS,
  GLOBAL_VOICE_SPACING_MS,
  RECENT_UTTERANCE_TTL_MS,
  UTTERANCE_CACHE_MAX_SIZE,
  UTTERANCE_CACHE_PRUNE_MS,
  ttsRuntimeState
} from "./TTSState";
import {
  base64WavToObjectUrl,
  cancelPendingSpeechPipeline,
  cleanupActiveCloudAudio,
  isCloudChannelBusy
} from "./CloudAudioPipeline";

export function drainNextQueuedSpeech(): void {
  if (!ttsRuntimeState.speechEnabled || ttsRuntimeState.pendingNonInterruptQueue.length === 0) return;
  const nextWords = ttsRuntimeState.pendingNonInterruptQueue.shift();
  if (nextWords) {
    dispatchSingleChannelSpeech(nextWords, false);
  }
}

export function speakWithWebSpeech(words: string, seqId: number): void {
  if (!ttsRuntimeState.speechEnabled || seqId !== ttsRuntimeState.speechSequenceId) return;
  if (typeof window === "undefined" || !window.speechSynthesis) return;

  const utterance = new SpeechSynthesisUtterance(words);
  utterance.rate = 1.1;
  utterance.pitch = 0.95;
  utterance.onend = () => {
    if (seqId === ttsRuntimeState.speechSequenceId) {
      drainNextQueuedSpeech();
    }
  };
  utterance.onerror = () => {
    if (seqId === ttsRuntimeState.speechSequenceId) {
      drainNextQueuedSpeech();
    }
  };
  window.speechSynthesis.speak(utterance);
}

export function dispatchSingleChannelSpeech(words: string, delayForCancel: boolean): void {
  const seqId = ++ttsRuntimeState.speechSequenceId;
  ttsRuntimeState.activeSpeechTimer = setTimeout(async () => {
    ttsRuntimeState.activeSpeechTimer = null;
    if (!ttsRuntimeState.speechEnabled || seqId !== ttsRuntimeState.speechSequenceId) return;

    const controller = new AbortController();
    ttsRuntimeState.activeTtsAbortController = controller;

    try {
      const { GeminiSystem } = await import("../../AI/External/Gemini");
      const cloudAudio = await GeminiSystem.generateSpeech(words, controller.signal);

      if (ttsRuntimeState.activeTtsAbortController === controller) {
        ttsRuntimeState.activeTtsAbortController = null;
      }

      if (!ttsRuntimeState.speechEnabled || controller.signal.aborted || seqId !== ttsRuntimeState.speechSequenceId) {
        return;
      }

      if (cloudAudio) {
        cleanupActiveCloudAudio();
        const objectUrl = base64WavToObjectUrl(cloudAudio);
        const audio = new Audio(objectUrl);
        ttsRuntimeState.activeCloudAudio = audio;
        ttsRuntimeState.activeCloudAudioUrl = objectUrl;

        audio.onended = () => {
          if (ttsRuntimeState.activeCloudAudio === audio) {
            cleanupActiveCloudAudio();
          }
          if (seqId === ttsRuntimeState.speechSequenceId) {
            drainNextQueuedSpeech();
          }
        };

        audio.onerror = () => {
          if (ttsRuntimeState.activeCloudAudio === audio) {
            cleanupActiveCloudAudio();
          }
          if (seqId === ttsRuntimeState.speechSequenceId) {
            speakWithWebSpeech(words, seqId);
          }
        };

        try {
          await audio.play();
        } catch (playErr) {
          console.error("Gemini Cloud TTS Playback failed, falling back to local:", playErr);
          if (ttsRuntimeState.activeCloudAudio === audio) {
            cleanupActiveCloudAudio();
          }
          speakWithWebSpeech(words, seqId);
        }
        return;
      }

      speakWithWebSpeech(words, seqId);
    } catch (innerErr: any) {
      if (ttsRuntimeState.activeTtsAbortController === controller) {
        ttsRuntimeState.activeTtsAbortController = null;
      }
      if (innerErr?.name === "AbortError" || controller.signal.aborted) {
        return;
      }
      console.error("Speech synthesis speak exception:", innerErr);
      speakWithWebSpeech(words, seqId);
    }
  }, delayForCancel ? CANCEL_GAP_DELAY_MS : 0);
}

/**
 * Trigger text-to-speech announcement safely using single-channel Cloud TTS + Web Speech API fallback.
 */
export function speakWords(words: string, interrupt = true): void {
  if (!ttsRuntimeState.speechEnabled) return;
  if (!words || !words.trim()) return;
  if (typeof window === "undefined" || !window.speechSynthesis) {
    console.warn("Speech synthesis not supported in this client environment.", words);
    return;
  }

  const now = Date.now();

  // Safeguard: Periodically prune the recent utterances cache to prevent memory leaks
  if (Object.keys(ttsRuntimeState.recentUtterances).length > UTTERANCE_CACHE_MAX_SIZE) {
    for (const key of Object.keys(ttsRuntimeState.recentUtterances)) {
      if (now - ttsRuntimeState.recentUtterances[key] > UTTERANCE_CACHE_PRUNE_MS) {
        delete ttsRuntimeState.recentUtterances[key];
      }
    }
  }

  // Safeguard 1: Ignore identical messages repeated within 3.0 seconds
  // (prevents collision feedback loops from crashing browser's audio threads)
  const lastTimeForText = ttsRuntimeState.recentUtterances[words] || 0;
  if (now - lastTimeForText < RECENT_UTTERANCE_TTL_MS) {
    return;
  }

  const cloudBusy = isCloudChannelBusy();
  const isWebSpeechBusy =
    Boolean(window.speechSynthesis.speaking || (window.speechSynthesis as any).pending);

  // When non-interrupting speech arrives while a channel is active, queue single latest message
  // rather than spawning overlapping Cloud TTS requests or competing Audio objects.
  if (!interrupt && (cloudBusy || isWebSpeechBusy)) {
    ttsRuntimeState.recentUtterances[words] = now;
    ttsRuntimeState.pendingNonInterruptQueue = [words];
    return;
  }

  // Safeguard 2: Enforce a master global voice spacing limit of 300ms
  // (prevents speech overlaps, rapid cancels, or heavy sound thrashing which crash local screen readers)
  if (now - ttsRuntimeState.lastSpokenTime < GLOBAL_VOICE_SPACING_MS) {
    return;
  }

  try {
    ttsRuntimeState.recentUtterances[words] = now;
    ttsRuntimeState.lastSpokenTime = now;

    // Safeguard 3: Cancel active Web Speech & in-flight/playing Cloud TTS safely
    let didCancel = false;
    if (interrupt) {
      cancelPendingSpeechPipeline(true);
      if (isWebSpeechBusy) {
        if (now - ttsRuntimeState.lastCancelTime > CANCEL_THRASH_GUARD_MS) {
          window.speechSynthesis.cancel();
          ttsRuntimeState.lastCancelTime = now;
          didCancel = true;
        } else {
          // Drop hardware Web Speech thrash to protect screen reader drivers
          return;
        }
      }
    }

    // Safeguard 4: The "speech-synthesis-cancel-gap" pattern (50ms gap) for clean single-channel dispatch
    dispatchSingleChannelSpeech(words, didCancel);
  } catch (err) {
    console.error("Speech synthesis failed gracefully:", err);
  }
}

export function setSpeechEnabled(enabled: boolean): void {
  ttsRuntimeState.speechEnabled = enabled;
  if (!enabled) {
    stopSpeaking();
  }
}

export function stopSpeaking(): void {
  cancelPendingSpeechPipeline(true);
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export function registerSpeechInterruptShortcut(): void {
  if (typeof window === "undefined" || ttsRuntimeState.interruptListenerRegistered) return;
  ttsRuntimeState.interruptListenerRegistered = true;
  window.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Control") {
      stopSpeaking();
    }
  });
}

registerSpeechInterruptShortcut();
