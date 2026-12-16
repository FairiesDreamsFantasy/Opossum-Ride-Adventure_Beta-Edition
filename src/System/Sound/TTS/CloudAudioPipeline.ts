/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ttsRuntimeState } from "./TTSState";

export function base64WavToObjectUrl(base64: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: "audio/wav" });
  return URL.createObjectURL(blob);
}

export function cleanupActiveCloudAudio(): void {
  if (ttsRuntimeState.activeCloudAudio) {
    try {
      ttsRuntimeState.activeCloudAudio.onended = null;
      ttsRuntimeState.activeCloudAudio.onerror = null;
      ttsRuntimeState.activeCloudAudio.pause();
      ttsRuntimeState.activeCloudAudio.removeAttribute("src");
      ttsRuntimeState.activeCloudAudio.load();
    } catch {
      // ignore cleanup failures
    }
    ttsRuntimeState.activeCloudAudio = null;
  }
  if (ttsRuntimeState.activeCloudAudioUrl) {
    try {
      URL.revokeObjectURL(ttsRuntimeState.activeCloudAudioUrl);
    } catch {
      // ignore revoke errors
    }
    ttsRuntimeState.activeCloudAudioUrl = null;
  }
}

export function cancelPendingSpeechPipeline(clearQueue = true): void {
  ttsRuntimeState.speechSequenceId += 1;
  if (ttsRuntimeState.activeSpeechTimer !== null) {
    clearTimeout(ttsRuntimeState.activeSpeechTimer);
    ttsRuntimeState.activeSpeechTimer = null;
  }
  if (ttsRuntimeState.activeTtsAbortController) {
    try {
      ttsRuntimeState.activeTtsAbortController.abort();
    } catch {
      // ignore abort errors
    }
    ttsRuntimeState.activeTtsAbortController = null;
  }
  cleanupActiveCloudAudio();
  if (clearQueue) {
    ttsRuntimeState.pendingNonInterruptQueue = [];
  }
}

export function isCloudChannelBusy(): boolean {
  return (
    Boolean(ttsRuntimeState.activeSpeechTimer) ||
    Boolean(ttsRuntimeState.activeTtsAbortController) ||
    Boolean(
      ttsRuntimeState.activeCloudAudio &&
      !ttsRuntimeState.activeCloudAudio.paused &&
      !ttsRuntimeState.activeCloudAudio.ended
    )
  );
}
