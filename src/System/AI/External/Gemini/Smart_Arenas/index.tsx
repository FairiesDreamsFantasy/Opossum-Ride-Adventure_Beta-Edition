/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from "./Types";
export * from "./Naming";
export * from "./Serializer";
export * from "./RamDisk";
export * from "./LocalArenaStoreBridge";
export * from "./Offline";
export * from "./Generator";
export * from "./Templates";

import { SmartArenaAIgenerator } from "./Generator";
import { SmartArenaOfflineGenerator } from "./Offline";

/**
 * Gemini-powered Smart Arena Generation.
 * Orchestrates multi-level campaigns with consistent themes, scientific acoustics,
 * and 9-category procedural template archetypes.
 */
export class SmartArenas extends SmartArenaAIgenerator {
  public static generateOfflineProceduralArena = SmartArenaOfflineGenerator.generateOfflineProceduralArena;
}

export default SmartArenas;
