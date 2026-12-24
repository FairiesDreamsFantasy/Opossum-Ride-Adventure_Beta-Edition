/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Advanced_Yamaha_Synthesizer Module
 * Secondary movement sound source modeled after Poodle Ride Adventure's Yamaha FM synthesizer
 * and typed against the polymorphic IYamahaSecondaryMovementSynth (ISynth) interface.
 */

export * from "./ISynth";
export * from "./FMCore";
export * from "./MovementSFX";

import { FeralPigSurfaceAcoustic } from "../../SFX/Category/Feral_Pig/Movements";
import { IYamahaSecondaryMovementSynth } from "./ISynth";
import {
  playYamahaGoatHoofClop,
  playYamahaMooseHoofStep,
  playYamahaPigCharge,
  playYamahaPigGaitStep,
  playYamahaPigGallop,
  playYamahaPigTrot,
  playYamahaPigWalk
} from "./MovementSFX";

export class AdvancedYamahaSynthesizer implements IYamahaSecondaryMovementSynth {
  public playMooseHoofStep(
    ctx: AudioContext,
    destination: AudioNode,
    mooseName: string,
    mooseType: "Bull" | "Cow",
    distance: number,
    surfaceName: string
  ): void {
    playYamahaMooseHoofStep(ctx, destination, mooseName, mooseType, distance, surfaceName);
  }

  public playPigWalk(
    ctx: AudioContext,
    destination: AudioNode,
    pitch: number,
    surface: FeralPigSurfaceAcoustic | string
  ): void {
    playYamahaPigWalk(ctx, destination, pitch, surface);
  }

  public playPigTrot(
    ctx: AudioContext,
    destination: AudioNode,
    pitch: number,
    surface: FeralPigSurfaceAcoustic | string
  ): void {
    playYamahaPigTrot(ctx, destination, pitch, surface);
  }

  public playPigGallop(
    ctx: AudioContext,
    destination: AudioNode,
    pitch: number,
    surface: FeralPigSurfaceAcoustic | string
  ): void {
    playYamahaPigGallop(ctx, destination, pitch, surface);
  }

  public playPigCharge(
    ctx: AudioContext,
    destination: AudioNode,
    pitch: number,
    surface: FeralPigSurfaceAcoustic | string,
    gender: "Boar" | "Sow"
  ): void {
    playYamahaPigCharge(ctx, destination, pitch, surface, gender);
  }

  public playPigGaitStep(
    ctx: AudioContext,
    destination: AudioNode,
    gait: "walk" | "trot" | "gallop" | "charge",
    gender: "Boar" | "Sow",
    distance: number,
    surface: FeralPigSurfaceAcoustic | string,
    lateralOffsetMeters: number
  ): void {
    playYamahaPigGaitStep(ctx, destination, gait, gender, distance, surface, lateralOffsetMeters);
  }

  public playGoatHoofClop(
    ctx: AudioContext,
    destination: AudioNode,
    distance: number,
    isKid: boolean,
    onWoodRamp: boolean,
    surfaceName: string
  ): void {
    playYamahaGoatHoofClop(ctx, destination, distance, isKid, onWoodRamp, surfaceName);
  }
}
