/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Centralized Registry: Moose
 */

import { MooseGeneralRegistry } from "./General";
import { MooseTemplatesRegistry } from "./Templates";
import { JosephMooseRegistry } from "./Joseph";
import { SystemRegistryBalthazarMoose } from "./Balthazar";
import { SystemRegistryTristanMoose, TristanMooseRegistry } from "./Tristan";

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
  timestamp: new Date().toISOString()
};

export {
  MooseGeneralRegistry,
  MooseTemplatesRegistry,
  JosephMooseRegistry,
  SystemRegistryBalthazarMoose,
  SystemRegistryTristanMoose,
  TristanMooseRegistry
};
