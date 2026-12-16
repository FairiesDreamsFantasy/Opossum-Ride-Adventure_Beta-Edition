/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createTTSMasterVolumeNode } from "../VolumeNodeFactory";

/**
 * Ultra-Scientific Master_Volume_Control Logic for TTS
 */
export class TTS_Master_Volume_Control_Logic {
  public static readonly type = "Master_Volume_Control";
  public static readonly module = "TTS";

  /**
   * Initializes the scientific Master_Volume_Control node with ultra-scientific parameters
   * @param ctx The active AudioContext
   */
  public static createNode(ctx: AudioContext): AudioNode {
    return createTTSMasterVolumeNode(ctx);
  }
}

export default TTS_Master_Volume_Control_Logic;
