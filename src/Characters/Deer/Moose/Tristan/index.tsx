/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { TristanMooseGeneral } from "./General";
import { drawTristan2D } from "./Animations/2-D";
import { drawTristan3D } from "./Animations/3-D";
import { drawTristanPolygons } from "./Animations/Polygons";
import { drawTristanPixelations } from "./Animations/Pixelations";
import { TRISTAN_DESCRIPTION, TRISTAN_DIMENSIONS, TRISTAN_PARTS } from "./Description";
import { TRISTAN_COLOR_PALETTE } from "./Animations/Color_Palette/Pattern_Palette";
import { TristanTelemetryBridgeC } from "./C";
import { TristanKinematicsKernelCPP } from "./C_Plus_Plus";
import { TristanBehaviorFSM_CSharp } from "./C_Sharp";
import { TristanGrowthModelerPython } from "./Python";
import { TristanAudioGuardRust } from "./Rust";
import { TristanSpatialProximityWASM } from "./Web_Assembly";
import { TristanSoundSynthesizer, tristanSoundSynthesizer } from "./Sound/Synthesizer";

export const TristanCharacterDescription = {
  general: TristanMooseGeneral,
  dimensions: TRISTAN_DIMENSIONS,
  parts: TRISTAN_PARTS,
  colors: TRISTAN_COLOR_PALETTE,
  biography: TRISTAN_DESCRIPTION
};

export const TristanMoose: React.FC<{
  width?: number;
  height?: number;
  renderMode?: "2D" | "3D" | "Polygons" | "Pixelations";
  isMonkeyMounted?: boolean;
}> = ({
  width = 120,
  height = 120,
  renderMode = "3D",
  isMonkeyMounted = false
}) => {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    if (renderMode === "2D") {
      drawTristan2D(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8);
    } else if (renderMode === "Polygons") {
      drawTristanPolygons(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8);
    } else if (renderMode === "Pixelations") {
      drawTristanPixelations(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8);
    } else {
      drawTristan3D(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8, isMonkeyMounted);
    }
  }, [width, height, renderMode, isMonkeyMounted]);

  return (
    <div id="tristan-moose-container" className="flex flex-col items-center p-2 rounded-lg bg-slate-900/60 text-slate-100 border border-slate-400/40">
      <canvas
        id="tristan-moose-canvas"
        ref={canvasRef}
        width={width}
        height={height}
        className="drop-shadow-lg"
      />
      <div id="tristan-moose-metadata" className="mt-2 text-center text-xs space-y-0.5">
        <p id="tristan-moose-name" className="font-bold text-slate-200">{TristanMooseGeneral.name} (Platinum Oversized Yearling Bull)</p>
        <p id="tristan-moose-role" className="text-red-300">Role: Villain / Serving Prison Time</p>
        <p id="tristan-moose-height" className="text-slate-300">Height: {TRISTAN_DIMENSIONS.shoulderHeightFeet} ft</p>
      </div>
    </div>
  );
};

export {
  drawTristan2D,
  drawTristan3D,
  drawTristanPolygons,
  drawTristanPixelations,
  TristanMooseGeneral,
  TRISTAN_DIMENSIONS,
  TRISTAN_DESCRIPTION,
  TRISTAN_COLOR_PALETTE,
  TristanTelemetryBridgeC,
  TristanKinematicsKernelCPP,
  TristanBehaviorFSM_CSharp,
  TristanGrowthModelerPython,
  TristanAudioGuardRust,
  TristanSpatialProximityWASM,
  TristanSoundSynthesizer,
  tristanSoundSynthesizer
};

export default TristanMoose;
