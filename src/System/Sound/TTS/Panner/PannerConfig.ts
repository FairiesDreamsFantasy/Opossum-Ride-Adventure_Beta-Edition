/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TTSPannerConfiguration {
  readonly panningModel: PanningModelType;
  readonly distanceModel: DistanceModelType;
  readonly refDistance: number;
  readonly maxDistance: number;
  readonly rolloffFactor: number;
  readonly coneInnerAngle: number;
  readonly coneOuterAngle: number;
  readonly coneOuterGain: number;
}

export const TTS_PANNER_CONFIG: TTSPannerConfiguration = Object.freeze({
  panningModel: "equalpower",
  distanceModel: "inverse",
  refDistance: 1,
  maxDistance: 10000,
  rolloffFactor: 1,
  coneInnerAngle: 360,
  coneOuterAngle: 0,
  coneOuterGain: 0
});
