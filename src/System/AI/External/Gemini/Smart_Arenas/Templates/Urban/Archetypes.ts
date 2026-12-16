/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArenaTemplateArchetype } from "../Types";

export const URBAN_TEMPLATES: ArenaTemplateArchetype[] = [
  {
    id: "urb_cobblestone",
    name: "Old Port Cobblestone Esplanade",
    category: "Urban",
    themePhrase: "Hand-Hewn Granite Cobblestone",
    surfaceType: "interlocking granite pavers with 0.85 dry kinetic friction",
    acoustics: {
      reverbDecaySec: 1.45,
      helmholtzHz: 110,
      absorptionAlpha: 0.08,
      dopplerFactor: 0.95
    },
    visuals: {
      fogDensity: 0.018,
      skyColor: "#334155",
      horizonColor: "#94A3B8",
      scenery: ["gaslight_lamp", "brick_townhouse_facade", "wrought_iron_archway"],
      ambientLight: 0.82
    },
    locationHint: {
      placeName: "Historic Harbor Esplanade",
      region: "Coastal Maritime Province",
      country: "Global Reserve",
      biome: "Redwood Coast",
      elevationMeters: 12,
      airDensityKgM3: 1.23,
      baseFriction: 0.85
    },
    narrativeSeed: "Vibrant maritime waterfront with brick warehouse facades, iron railings, and crisp hoof clicks on granite."
  },
  {
    id: "urb_skybridge",
    name: "Metropolitan Steel Flyover Viaduct",
    category: "Urban",
    themePhrase: "Structural Truss Viaduct",
    surfaceType: "grooved structural polymer deck with anti-skid aggregate",
    acoustics: {
      reverbDecaySec: 0.85,
      helmholtzHz: 140,
      absorptionAlpha: 0.22,
      dopplerFactor: 0.98
    },
    visuals: {
      fogDensity: 0.012,
      skyColor: "#0F172A",
      horizonColor: "#38BDF8",
      scenery: ["steel_truss_span", "skyline_glass_reflection", "elevation_guardrail"],
      ambientLight: 0.90
    },
    locationHint: {
      placeName: "Skyway Sector Nine",
      region: "Central Metro District",
      country: "Sanctuary Corridor",
      biome: "Alpine Ridge",
      elevationMeters: 310,
      airDensityKgM3: 1.15,
      baseFriction: 0.90
    },
    narrativeSeed: "Elevated four-lane viaduct spanning across modern city canyons with laminar crosswinds and wide sightlines."
  }
];
