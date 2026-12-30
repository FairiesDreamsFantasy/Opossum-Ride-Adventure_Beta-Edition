/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ObsidianErgSubArena } from "./Obsidian_Erg";
import { SaltPanBasinSubArena } from "./Salt_Pan_Basin";
import { RedSandstoneMesaSubArena } from "./Red_Sandstone_Mesa";
import { OasisPalmWadiSubArena } from "./Oasis_Palm_Wadi";
import { QuartzSingingDunesSubArena } from "./Quartz_Singing_Dunes";
import { ChalkBadlandsSubArena } from "./Chalk_Badlands";
import { CanyonArroyoSubArena } from "./Canyon_Arroyo";

export const DesertArena = {
  "id": "desert",
  "name": "The Crimson Saharan Dunes",
  "description": "A scorching, endless desert landscape with fine drifting sand and monumental dunes.",
  "surfaceType": "fine drifting sand",
  "footstepSound": "soft sand displacement hiss",
  "colorBase": "#92400e",
  "ambientNoise": "howling desert dust storms",
  "lightingLevel": 1.0,
  "skyColor": "#78350f",
  "horizonColor": "#f59e0b",
  "frameColor": "#b45309",
  "groundColor": "#92400e",
  "fireflyColor": "#fef08a",
  SubArenas: {
    ObsidianErgSubArena,
    SaltPanBasinSubArena,
    RedSandstoneMesaSubArena,
    OasisPalmWadiSubArena,
    QuartzSingingDunesSubArena,
    ChalkBadlandsSubArena,
    CanyonArroyoSubArena
  }
};

export {
  ObsidianErgSubArena,
  SaltPanBasinSubArena,
  RedSandstoneMesaSubArena,
  OasisPalmWadiSubArena,
  QuartzSingingDunesSubArena,
  ChalkBadlandsSubArena,
  CanyonArroyoSubArena
};

export default DesertArena;

export * from "./Description";
