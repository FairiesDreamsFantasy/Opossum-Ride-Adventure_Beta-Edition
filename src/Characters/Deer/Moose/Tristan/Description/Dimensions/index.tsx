/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TristanDimensions {
  shoulderHeightFeet: number;
  shoulderHeightInches: number;
  snoutLengthRelative: number;
  reddishBrownMuzzlePercentage: number;
  antlerSpreadFeet: number;
  hoofThicknessFactor: number;
  yearlingBullAgeClass: string;
}

export const TRISTAN_DIMENSIONS: TristanDimensions = {
  shoulderHeightFeet: 7.0, // 7 feet for scale (oversized yearling bull)
  shoulderHeightInches: 84.0,
  snoutLengthRelative: 1.0,
  reddishBrownMuzzlePercentage: 10, // Reddish-brown on 10% from tip of his muzzle
  antlerSpreadFeet: 5.8,
  hoofThicknessFactor: 1.15,
  yearlingBullAgeClass: "Oversized Rapid-Growth Yearling Bull"
};
