/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * Centralized Registry: Moose
 */

import { MooseGeneralRegistry } from "./General";
import { MooseTemplatesRegistry } from "./Templates";
import { JosephMooseRegistry } from "./Joseph";
import { SystemRegistryBalthazarMoose } from "./Balthazar";
import { SystemRegistryTristanMoose, TristanMooseRegistry } from "./Tristan";
import { SystemRegistryWildWhiteMooseCohort, WildWhiteMooseRegistry, WILD_WHITE_MALICIOUS_MOOSE_REGISTRY } from "./Wild_White";

export const MooseRegistry = {
  id: "deer-moose",
  name: "Moose",
  parentFamily: "Deer (Cervidae)",
  category: "System Characters",
  general: MooseGeneralRegistry,
  templates: MooseTemplatesRegistry,
  characters: {
    Joseph: JosephMooseRegistry,
    Balthazar: SystemRegistryBalthazarMoose,
    Tristan: SystemRegistryTristanMoose
  },
  wildWhiteCohort: SystemRegistryWildWhiteMooseCohort,
  timestamp: new Date().toISOString()
};

export {
  MooseGeneralRegistry,
  MooseTemplatesRegistry,
  JosephMooseRegistry,
  SystemRegistryBalthazarMoose,
  SystemRegistryTristanMoose,
  TristanMooseRegistry,
  SystemRegistryWildWhiteMooseCohort,
  WildWhiteMooseRegistry,
  WILD_WHITE_MALICIOUS_MOOSE_REGISTRY
};
