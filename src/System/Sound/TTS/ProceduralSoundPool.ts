/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { playTickSound } from "../SFX/Category/Movement/Play_Tick";
import { playJumpSound } from "../SFX/Category/Movement/Play_Jump";
import { playCrashSound } from "../SFX/Category/Movement/Collision/General";
import { playChatterSound } from "../SFX/Category/Opossum/Elegant/Play_Chatter";
import { WiiControllerManager } from "../../Keyboards_and_Controllers/Controller/Wii";
import { getSharedAudioContext } from "./AudioContextSingleton";
import { MAX_ACTIVE_TTS_VOICES, ttsRuntimeState } from "./TTSState";

export function pruneTtsVoices(currentTime: number): void {
  ttsRuntimeState.activeTtsVoices = ttsRuntimeState.activeTtsVoices.filter((v) => {
    if (currentTime >= v.endTime) {
      v.nodes.forEach((node) => {
        try {
          node.disconnect();
        } catch {
          // ignore disconnect errors
        }
      });
      return false;
    }
    return true;
  });
}

export function enforceTtsVoiceLimit(currentTime: number): void {
  pruneTtsVoices(currentTime);
  if (ttsRuntimeState.activeTtsVoices.length >= MAX_ACTIVE_TTS_VOICES) {
    const oldest = ttsRuntimeState.activeTtsVoices.shift();
    if (oldest) {
      oldest.nodes.forEach((node) => {
        try {
          if ("stop" in node) {
            node.stop();
          }
        } catch {
          // ignore stop errors
        }
        try {
          node.disconnect();
        } catch {
          // ignore disconnect errors
        }
      });
    }
  }
}

/**
 * Play procedural synthesized chime sound using Web Audio API (completely native, web-native fallback)
 */
export function playProceduralSound(
  type: "tick" | "chatter" | "jump" | "crash",
  isRetro = false
): void {
  const ctx = getSharedAudioContext();
  if (!ctx || ctx.state === "suspended") return;

  try {
    const now = ctx.currentTime;
    enforceTtsVoiceLimit(now);

    let result;
    if (type === "chatter") {
      result = playChatterSound(ctx, ctx.destination, isRetro);
    } else if (type === "tick") {
      result = playTickSound(ctx, ctx.destination);
    } else if (type === "jump") {
      result = playJumpSound(ctx, ctx.destination);
    } else if (type === "crash") {
      WiiControllerManager.triggerRumble(400);
      if (!ttsRuntimeState.genericCrashSoundState) return;
      result = playCrashSound(ctx, ctx.destination);
    }

    if (result) {
      ttsRuntimeState.activeTtsVoices.push({
        nodes: result.nodes,
        endTime: result.endTime
      });
    }
  } catch (err) {
    console.warn("Web Audio API not allowed yet, click required.", err);
  }
}
