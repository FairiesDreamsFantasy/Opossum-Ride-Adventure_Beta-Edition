/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TTS_PANNER_CONFIG } from "./PannerConfig";

export function createTTSPannerNode(ctx: AudioContext): PannerNode {
  const panner = ctx.createPanner();
  panner.panningModel = TTS_PANNER_CONFIG.panningModel;
  panner.distanceModel = TTS_PANNER_CONFIG.distanceModel;
  panner.refDistance = TTS_PANNER_CONFIG.refDistance;
  panner.maxDistance = TTS_PANNER_CONFIG.maxDistance;
  panner.rolloffFactor = TTS_PANNER_CONFIG.rolloffFactor;
  panner.coneInnerAngle = TTS_PANNER_CONFIG.coneInnerAngle;
  panner.coneOuterAngle = TTS_PANNER_CONFIG.coneOuterAngle;
  panner.coneOuterGain = TTS_PANNER_CONFIG.coneOuterGain;
  return panner;
}
