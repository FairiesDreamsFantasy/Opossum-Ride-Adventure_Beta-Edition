/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SkyTemplateProfile {
  id: string;
  name: string;
  timeOfDayLabel: "Dawn" | "Midday" | "Golden Hour" | "Dusk" | "Midnight Aurora" | "Starlight";
  zenithColor: string;
  horizonColor: string;
  fogDensity: number;
  ambientLight: number;
  rayleighFactor: number;
  celestialBodies: string[];
}

export const SKY_TEMPLATES: SkyTemplateProfile[] = [
  {
    id: "sky_golden_hour",
    name: "Sub-Alpine Golden Hour Flare",
    timeOfDayLabel: "Golden Hour",
    zenithColor: "#1E3A8A",
    horizonColor: "#F59E0B",
    fogDensity: 0.018,
    ambientLight: 0.94,
    rayleighFactor: 1.25,
    celestialBodies: ["low_golden_sun", "subtle_crescent_moon"]
  },
  {
    id: "sky_aurora_night",
    name: "Boreal Emerald Aurora Borealis",
    timeOfDayLabel: "Midnight Aurora",
    zenithColor: "#050814",
    horizonColor: "#10B981",
    fogDensity: 0.012,
    ambientLight: 0.55,
    rayleighFactor: 0.60,
    celestialBodies: ["waving_green_aurora_curtain", "milky_way_band", "polaris_star"]
  },
  {
    id: "sky_crisp_noon",
    name: "Stratospheric Rayleigh Azure Noon",
    timeOfDayLabel: "Midday",
    zenithColor: "#0284C7",
    horizonColor: "#BAE6FD",
    fogDensity: 0.008,
    ambientLight: 1.00,
    rayleighFactor: 1.00,
    celestialBodies: ["zenith_blazing_sun"]
  },
  {
    id: "sky_purple_dusk",
    name: "Desert Violet Twilight Glow",
    timeOfDayLabel: "Dusk",
    zenithColor: "#312E81",
    horizonColor: "#F43F5E",
    fogDensity: 0.024,
    ambientLight: 0.72,
    rayleighFactor: 1.40,
    celestialBodies: ["evening_star_venus", "fading_crimson_horizon"]
  }
];
