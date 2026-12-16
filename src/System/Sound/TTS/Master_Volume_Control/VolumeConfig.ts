/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TTSVolumeConfiguration {
  readonly defaultMasterGain: number;
}

export const TTS_VOLUME_CONFIG: TTSVolumeConfiguration = Object.freeze({
  defaultMasterGain: 1.0
});
