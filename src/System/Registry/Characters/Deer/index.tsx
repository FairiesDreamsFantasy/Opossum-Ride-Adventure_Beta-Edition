/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  MooseRegistry,
  MooseGeneralRegistry,
  MooseTemplatesRegistry,
  JosephMooseRegistry,
  SystemRegistryBalthazarMoose,
  SystemRegistryTristanMoose,
  TristanMooseRegistry
} from "./Moose";

export const DeerRegistry = {
  id: "deer",
  name: "Deer",
  category: "System Characters",
  Moose: MooseRegistry,
  timestamp: new Date().toISOString()
};

export {
  MooseRegistry,
  MooseGeneralRegistry,
  MooseTemplatesRegistry,
  JosephMooseRegistry,
  SystemRegistryBalthazarMoose,
  SystemRegistryTristanMoose,
  TristanMooseRegistry
};
export default DeerRegistry;
