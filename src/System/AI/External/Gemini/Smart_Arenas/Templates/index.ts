/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from "./Types";
export * from "./Inspirations";
export * from "./Urban";
export * from "./Animals_and_Nature";
export * from "./Science_Fiction";
export * from "./Arts_and_Crafts";
export * from "./Travel";
export * from "./Idren-Friendly_Inspired";
export * from "./Simple_Template";
export * from "./Rainbows_and_Gardens";
export * from "./Skies";

import { ArenaTemplateArchetype } from "./Types";
import { INSPIRATION_TEMPLATES } from "./Inspirations";
import { URBAN_TEMPLATES } from "./Urban";
import { ANIMALS_AND_NATURE_TEMPLATES } from "./Animals_and_Nature";
import { SCIENCE_FICTION_TEMPLATES } from "./Science_Fiction";
import { ARTS_AND_CRAFTS_TEMPLATES } from "./Arts_and_Crafts";
import { TRAVEL_TEMPLATES } from "./Travel";
import { IDREN_FRIENDLY_TEMPLATES } from "./Idren-Friendly_Inspired";
import { SIMPLE_TEMPLATES, SIMPLE_PIXELATED_TEMPLATES } from "./Simple_Template";
import { RAINBOWS_AND_GARDENS_TEMPLATES } from "./Rainbows_and_Gardens";
import { SKY_TEMPLATES, SkyTemplateProfile } from "./Skies";

export const ALL_ARENA_TEMPLATES: ArenaTemplateArchetype[] = [
  ...INSPIRATION_TEMPLATES,
  ...URBAN_TEMPLATES,
  ...ANIMALS_AND_NATURE_TEMPLATES,
  ...SCIENCE_FICTION_TEMPLATES,
  ...ARTS_AND_CRAFTS_TEMPLATES,
  ...TRAVEL_TEMPLATES,
  ...IDREN_FRIENDLY_TEMPLATES,
  ...SIMPLE_TEMPLATES,
  ...SIMPLE_PIXELATED_TEMPLATES,
  ...RAINBOWS_AND_GARDENS_TEMPLATES
];

export class ArenaTemplateRegistry {
  public static getAll(): ArenaTemplateArchetype[] {
    return ALL_ARENA_TEMPLATES;
  }

  public static getByCategory(category: string): ArenaTemplateArchetype[] {
    return ALL_ARENA_TEMPLATES.filter(
      (t) => t.category.toLowerCase() === category.toLowerCase()
    );
  }

  public static getById(id: string): ArenaTemplateArchetype | undefined {
    return ALL_ARENA_TEMPLATES.find((t) => t.id === id);
  }

  public static sampleArchetype(seedNumber: number): ArenaTemplateArchetype {
    const idx = Math.abs(seedNumber) % ALL_ARENA_TEMPLATES.length;
    return ALL_ARENA_TEMPLATES[idx];
  }

  public static sampleSky(seedNumber: number): SkyTemplateProfile {
    const idx = Math.abs(seedNumber) % SKY_TEMPLATES.length;
    return SKY_TEMPLATES[idx];
  }
}
