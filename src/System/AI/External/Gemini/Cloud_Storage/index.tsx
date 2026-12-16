/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from "./Types";
export * from "./Serializer";
export * from "./Client";

import { GeminiCloudStorageGeneral } from "./General";
import { GeminiCloudStorageClient } from "./Client";

export const GeminiCloudStorage = {
  General: GeminiCloudStorageGeneral,
  Client: GeminiCloudStorageClient
};