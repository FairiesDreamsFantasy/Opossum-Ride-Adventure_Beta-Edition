/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Advanced_Yamaha_Synthesizer / ISynth
 * Polymorphic secondary synthesizer contract modeled after Poodle Ride Adventure's ISynth architecture
 * and adapted for Opossum Ride Adventure's non-opossum movement acoustics.
 */

import { FeralPigSurfaceAcoustic } from "../../SFX/Category/Feral_Pig/Movements";

export interface IYamahaSecondaryMovementSynth {
  playMooseHoofStep(
    ctx: AudioContext,
    destination: AudioNode,
    mooseName: string,
    mooseType: "Bull" | "Cow",
    distance: number,
    surfaceName: string
  ): void;

  playPigWalk(
    ctx: AudioContext,
    destination: AudioNode,
    pitch: number,
    surface: FeralPigSurfaceAcoustic | string
  ): void;

  playPigTrot(
    ctx: AudioContext,
    destination: AudioNode,
    pitch: number,
    surface: FeralPigSurfaceAcoustic | string
  ): void;

  playPigGallop(
    ctx: AudioContext,
    destination: AudioNode,
    pitch: number,
    surface: FeralPigSurfaceAcoustic | string
  ): void;

  playPigCharge(
    ctx: AudioContext,
    destination: AudioNode,
    pitch: number,
    surface: FeralPigSurfaceAcoustic | string,
    gender: "Boar" | "Sow"
  ): void;

  playPigGaitStep(
    ctx: AudioContext,
    destination: AudioNode,
    gait: "walk" | "trot" | "gallop" | "charge",
    gender: "Boar" | "Sow",
    distance: number,
    surface: FeralPigSurfaceAcoustic | string,
    lateralOffsetMeters: number
  ): void;

  playGoatHoofClop(
    ctx: AudioContext,
    destination: AudioNode,
    distance: number,
    isKid: boolean,
    onWoodRamp: boolean,
    surfaceName: string
  ): void;
}
