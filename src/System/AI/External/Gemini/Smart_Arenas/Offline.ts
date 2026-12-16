/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FeralPigManager, FeralPigEntity } from "../../../../../Characters/Pigs/Feral";
import { GeminiMaps } from "../Maps";
import { SmartArenaConfig } from "./Types";

export class SmartArenaOfflineGenerator {
  public static generateOfflineProceduralArena(id: number): SmartArenaConfig {
    const seed = id * 10007 + 42;
    let prngA = seed;
    const prng = () => {
      prngA = (prngA + 0x6D2B79F5) | 0;
      let t = Math.imul(prngA ^ (prngA >>> 15), 1 | prngA);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const inspirations = [
      { name: "Giant's Causeway Basalt Coast", place: "ai_gen_causeway_coast", surface: "interlocking hexagonal basalt slabs", sky: "#2B4162", horizon: "#729B79", reverb: 1.85, hz: 65 },
      { name: "Redwood National Canopy", place: "ai_gen_redwood_canopy", surface: "damp aromatic sequoia mulch", sky: "#386641", horizon: "#6A994E", reverb: 0.95, hz: 120 },
      { name: "Luminescent Crystal Caverns", place: "ai_gen_crystal_cavern", surface: "resonant piezoelectric quartz sheets", sky: "#130A2A", horizon: "#5A189A", reverb: 3.2, hz: 45 },
      { name: "Mount Fuji Volcanic Ridge", place: "ai_gen_fuji_ridge", surface: "compacted porous andesite tephra", sky: "#1E3888", horizon: "#F5EE9E", reverb: 0.65, hz: 180 },
      { name: "Cloudtop Sky Citadel", place: "ai_gen_sky_citadel", surface: "polished aerogel marble flags", sky: "#48CAE4", horizon: "#ADE8F4", reverb: 0.45, hz: 210 },
      { name: "Yellowstone Hydrothermal Basin", place: "ai_gen_yellowstone_basin", surface: "sintered siliceous travertine terrace", sky: "#D68C45", horizon: "#EE964B", reverb: 1.1, hz: 95 },
      { name: "Atlantis Bioluminescent Trench", place: "ai_gen_atlantis_trench", surface: "phosphorescent calcified coral shelf", sky: "#03045E", horizon: "#0077B6", reverb: 2.75, hz: 50 },
      { name: "Sahara Erg Chebbi Dunes", place: "ai_gen_erg_chebbi", surface: "rippled fine silicate dune crests", sky: "#E09F3E", horizon: "#FFF3B0", reverb: 0.35, hz: 240 },
      { name: "Cybernetic Obsidian Grid", place: "ai_gen_obsidian_grid", surface: "vitreous black volcanic glass tiles", sky: "#0D0D0D", horizon: "#3A0CA3", reverb: 2.1, hz: 75 }
    ];

    const inspIdx = Math.floor(prng() * inspirations.length);
    const chosen = inspirations[inspIdx];

    const levels = [1, 2, 3].map((lvlNum) => {
      const subInsp = inspirations[(inspIdx + lvlNum - 1) % inspirations.length];
      const mooseDensity = Number((0.2 + prng() * 0.55).toFixed(2));
      const monkeyAggression = Number((0.15 + prng() * 0.65).toFixed(2));
      const monkeyRidingMooseRatio = Number((0.1 + prng() * 0.5).toFixed(2));
      const feralPigDensity = Number((0.2 + prng() * 0.5).toFixed(2));
      const lvlId = (id * 3) + lvlNum;

      const spawnedPigs: FeralPigEntity[] = [
        FeralPigManager.spawnFeralPig(lvlId * 100 + 1, "Boar", "trail", 450, 0),
        FeralPigManager.spawnFeralPig(lvlId * 100 + 2, "Sow", "trail", 950, 0)
      ];

      return {
        id: lvlId,
        name: `Sector ${lvlNum}: ${subInsp.name}`,
        placeId: subInsp.place,
        theme: prng() > 0.5 ? "Serene" : "Dynamic",
        gravity: Number((0.85 + prng() * 0.3).toFixed(2)),
        windSpeed: Math.floor(prng() * 14),
        mooseDensity,
        monkeyAggression,
        monkeyRidingMooseRatio,
        feralPigDensity,
        feralPigs: spawnedPigs,
        surfaceType: subInsp.surface,
        longDescription: `Geologically synthesized sector featuring ${subInsp.surface}. Microclimate acoustic reverberation RT60 calculated at ${subInsp.reverb}s with a ${subInsp.hz}Hz Helmholtz baseline resonance.`,
        acoustics: {
          reverbDecaySec: subInsp.reverb,
          helmholtzHz: subInsp.hz,
          absorptionAlpha: Number((0.1 + prng() * 0.4).toFixed(2)),
          dopplerFactor: 0.95
        },
        visuals: {
          fogDensity: Number((0.01 + prng() * 0.05).toFixed(3)),
          skyColor: subInsp.sky,
          horizonColor: subInsp.horizon,
          ambientLight: Number((0.6 + prng() * 0.4).toFixed(2))
        }
      };
    });

    return {
      id,
      name: `Arena ${id}: ${chosen.name}`,
      theme: `Scientific Simulation of ${chosen.name}`,
      realWorldBlueprint: GeminiMaps.generateArenaBlueprint(id),
      levels,
      hotspots: [
        { x: Math.floor(prng() * 1000), y: Math.floor(prng() * 500), type: "bonus" },
        { x: Math.floor(1000 + prng() * 1000), y: Math.floor(prng() * 500), type: "danger" }
      ]
    };
  }
}
