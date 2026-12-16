/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AIOpossum } from "../../Types";
import { enforceAIOpossumBiometrics } from "../../Biometrics";

export interface AIPolygonMeshSpec {
  torsoSegmentsU: number;
  torsoSegmentsV: number;
  craniumSubdivisions: number;
  tailControlSegments: number;
  estimatedTriangles: number;
  boundingVolumeCubicFeet: number;
}

export function buildAIPolygonMeshSpec(data?: AIOpossum): AIPolygonMeshSpec {
  const clamped = data ? enforceAIOpossumBiometrics(data) : null;
  const lengthFt = (clamped?.bodyLengthInches ?? 84) / 12;
  const widthFt = (clamped?.bodyWidthInches ?? 36) / 12;
  const heightFt = (clamped?.shoulderHeightInches ?? 60) / 12;
  const isFurry = clamped?.furType !== "Smooth";

  const torsoSegmentsU = isFurry ? 28 : 20;
  const torsoSegmentsV = isFurry ? 20 : 14;
  const craniumSubdivisions = 18;
  const tailControlSegments = 12;
  const estimatedTriangles = torsoSegmentsU * torsoSegmentsV * 2 + craniumSubdivisions * 16 + tailControlSegments * 8;
  const boundingVolumeCubicFeet = Number(((4 / 3) * Math.PI * (widthFt / 2) * (heightFt / 2) * (lengthFt / 2)).toFixed(2));

  return {
    torsoSegmentsU,
    torsoSegmentsV,
    craniumSubdivisions,
    tailControlSegments,
    estimatedTriangles,
    boundingVolumeCubicFeet
  };
}

export const AIAnimationPolygons: React.FC<{ data?: AIOpossum }> = ({ data }) => {
  const mesh = buildAIPolygonMeshSpec(data);
  return (
    <div
      className="ai-animation-polygons"
      data-triangles={mesh.estimatedTriangles}
      data-volume-cu-ft={mesh.boundingVolumeCubicFeet}
    />
  );
};
