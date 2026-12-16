/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Snell's Law & Cauchy dispersion baselines for water-droplet internal reflection
 * producing primary (~42.0° red-outer) and secondary (~51.0° violet-outer) rainbow arcs.
 */
export const RAINBOW_OPTICS_PHYSICS = {
  primaryRainbowDeviationDeg: 42.0,
  secondaryRainbowDeviationDeg: 51.0,
  waterRefractiveIndexRed656nm: 1.331,
  waterRefractiveIndexViolet405nm: 1.343,
  mistDropletRadiusMicrons: 185,
  sunshowerRayleighScattering: 1.18
} as const;

export const RAINBOW_GARDEN_VISUAL_PROFILES = {
  prismaticWaterfall: {
    fogDensity: 0.022,
    skyColor: "#0EA5E9",
    horizonColor: "#FDE68A",
    ambientLight: 0.96,
    scenery: [
      "primary_double_rainbow_arc",
      "heirloom_climbing_rose_trellis",
      "misting_limestone_cascade",
      "sunshower_dewdrop_ferns"
    ]
  },
  conservatoryArcade: {
    fogDensity: 0.016,
    skyColor: "#0284C7",
    horizonColor: "#FBCFE8",
    ambientLight: 0.94,
    scenery: [
      "prism_glass_botanical_arch",
      "lavender_and_marigold_border",
      "copper_rainwater_channel",
      "spectral_sunbeam_refraction"
    ]
  },
  sunshowerCloverDell: {
    fogDensity: 0.026,
    skyColor: "#2563EB",
    horizonColor: "#A7F3D0",
    ambientLight: 0.91,
    scenery: [
      "violet_to_crimson_horizon_bow",
      "sweet_clover_and_iris_patch",
      "mossy_quartz_stepping_stones",
      "pollinator_sun_meadow"
    ]
  }
} as const;
