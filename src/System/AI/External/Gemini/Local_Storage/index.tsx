/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GeminiLocalStorageGeneral } from "./General";
import { GeminiLocalArenaStore } from "./ArenaStore";

export { GeminiLocalArenaStore };

export const GeminiLocalStorage = {
  General: GeminiLocalStorageGeneral,
  ArenaStore: GeminiLocalArenaStore,
  systemName: "Gemini AI Local Storage Subsystem"
};

export default GeminiLocalStorage;
