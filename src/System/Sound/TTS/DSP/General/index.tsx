/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createTTSDspFilterNode } from "../DSPFilterFactory";

/**
 * Ultra-Scientific DSP Logic for TTS
 */
export class TTS_DSP_Logic {
  public static readonly type = "DSP";
  public static readonly module = "TTS";

  /**
   * Initializes the scientific DSP node with ultra-scientific parameters
   * @param ctx The active AudioContext
   */
  public static createNode(ctx: AudioContext): AudioNode {
    return createTTSDspFilterNode(ctx);
  }
}

export default TTS_DSP_Logic;
