/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from "./Types";
export * from "./CloudNPCRenderer";
export * from "./NPCGenerator";
export * from "./_Wildcard_";

import { CharactersWildcard } from "./_Wildcard_";
import { NPCGenerator } from "./NPCGenerator";

export const GeminiCharacters = {
  ...CharactersWildcard,
  synthesizeCloudNPC: NPCGenerator.synthesizeCloudNPC
};

export default GeminiCharacters;
