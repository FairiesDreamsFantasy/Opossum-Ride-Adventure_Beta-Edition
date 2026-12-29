/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { OpossumCharacter, RiderCharacter, GameViewMode, GameLevel, TickItem, Opponent, ObstacleItem, AnimalItem } from "../../../../types";
import { VISUAL_CONSTANTS } from "../../../Visuals";
import {
  CraftedOpossumRenderKernel,
  drawCraftedOpossum2D,
  drawCraftedOpossum3D,
  drawCraftedOpossumForeground3D,
  drawCraftedOpossumPolygons,
  renderCraftedOpossumPOV,
  resolveOpossumVisualProfile,
  resolveRiderLegColors,
  resolveRiderMountLayout
} from "./CraftedOpossumRenderKernel";
import { MonkeyCharacterModel } from "../../../../Characters/Monkeys";
import { MooseCharacterModel } from "../../../../Characters/Deer/Moose";
import { drawGoatCameo2D, drawGoatCameo3D } from "../../../../Characters/Goats";

import { drawEdibleItem, getEdibleItemName } from "./Items";
import { IntegrityShadow } from "../../../Security/Phantom/Integrity_Shadow";
import { INITIAL_PLACES, PlaceDefinition } from "../../../../Arena";
import { isPiratedSwitchCartridge } from "../../../Security/Copyleft_Enforcement";
import { isCropFieldPlaceId } from "../../../AI/In-Game/Category/Accessibility/Narration/Arena/Crop_Field";
import { isVegetableFieldPlaceId } from "../../../AI/In-Game/Category/Accessibility/Narration/Arena/Vegetable_Field";
import { isWildernessPlaceId } from "../../../AI/In-Game/Category/Accessibility/Narration/Arena/Wilderness";
import { CROP_FIELD_BORDER_TRIANGLE_COLORS, CROP_FIELD_PATH_36_BLOCK_COLORS } from "../../../Building_Blocks/Triangular_Stone_Path";
import { GrandTeaRoomSign, GRAND_TEA_ROOM_SIGN_SPEC, drawGrandTeaRoomSign } from "../../../Building_Blocks/Signs";
import { renderWorld2Courtyard2D, renderWorld2Courtyard3D as renderWorld2Courtyard3DCore, CourtyardCopyleftScene } from "./World_2/Temple_Courtyard";
import { CanvasTextPurityPolicy } from "./CanvasTextPurityPolicy";
import { DepthSortViewportKernel } from "./DepthSortViewportKernel";
import { renderGeminiAISky } from "./AISkyRenderer";
export { drawEdibleItem, getEdibleItemName, CanvasTextPurityPolicy, DepthSortViewportKernel, CourtyardCopyleftScene, GrandTeaRoomSign, CraftedOpossumRenderKernel };

/**
 * Renders the 2D Top-Down Blueprint or World view.
 */
export function render2DView(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  currentLevel: GameLevel,
  state: {
    foyerX: number;
    foyerY: number;
    doorOpenProgress: number;
    foyerDirection: string;
    playerZ: number;
    visualLaneX: number;
    playerY: number;
  },
  localTicks: TickItem[],
  localObstacles: ObstacleItem[],
  localOpponents: Opponent[],
  localAnimals: AnimalItem[],
  selectedOpossum: OpossumCharacter,
  defaultRider: RiderCharacter,
  wireframe: boolean
) {
  // --- 🛡️ Distributed Security Heartbeat (Phantom Tier) ---
  IntegrityShadow.performShadowAudit();
  if (currentLevel.placeId === "temple_courtyard") {
    renderWorld2Courtyard2D(ctx, width, height, state, selectedOpossum, defaultRider, wireframe);
    return;
  }
  if (currentLevel.id === 0) {
    // ==================== LEVEL 0 FOYER 2D BLUEPRINT VIEW ====================
    const sideMargin = Math.min(width, height) * 0.08;
    const roomSize = Math.min(width, height) - sideMargin * 2;
    const startX = (width - roomSize) / 2;
    const startY = (height - roomSize) / 2;

    const mapX = (gx: number) => startX + (gx / 2000) * roomSize;
    const mapY = (gy: number) => startY + (1 - gy / 2200) * roomSize;

    ctx.fillStyle = "#0f172a"; 
    ctx.fillRect(startX, startY, roomSize, roomSize);

    const foyY0 = mapY(0);
    const foyY2000 = mapY(2000);
    const foyH = foyY0 - foyY2000;

    ctx.fillStyle = "#1e1b4b"; 
    ctx.fillRect(startX, foyY2000, roomSize, foyH);

    const tilesOnSide = 10;
    const tileW = roomSize / tilesOnSide;
    const tileH = foyH / tilesOnSide;
    for (let tx = 0; tx < tilesOnSide; tx++) {
      for (let ty = 0; ty < tilesOnSide; ty++) {
        ctx.fillStyle = ((tx + ty) % 2 === 0) ? "rgba(249, 115, 22, 0.08)" : "rgba(124, 58, 237, 0.08)";
        ctx.fillRect(startX + tx * tileW, foyY2000 + ty * tileH, tileW, tileH);
      }
    }

    ctx.strokeStyle = "rgba(139, 92, 246, 0.2)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= tilesOnSide; i++) {
      ctx.moveTo(startX + i * tileW, foyY2000);
      ctx.lineTo(startX + i * tileW, foyY0);
      ctx.moveTo(startX, foyY2000 + i * tileH);
      ctx.lineTo(startX + roomSize, foyY2000 + i * tileH);
    }
    ctx.stroke();

    const porY2200 = mapY(2200);
    const porH = foyY2000 - porY2200;
    ctx.fillStyle = "#7c2d12"; 
    ctx.fillRect(startX, porY2200, roomSize, porH);

    ctx.strokeStyle = "rgba(251, 146, 60, 0.25)";
    ctx.lineWidth = 1;
    const deckLinesCount = 3;
    const deckLineH = porH / deckLinesCount;
    ctx.beginPath();
    for (let i = 1; i < deckLinesCount; i++) {
      ctx.moveTo(startX, porY2200 + i * deckLineH);
      ctx.lineTo(startX + roomSize, porY2200 + i * deckLineH);
    }
    ctx.stroke();

    ctx.strokeStyle = "#475569"; 
    ctx.lineWidth = 4;
    const wallX990 = mapX(990);
    const wallX1010 = mapX(1010);

    ctx.beginPath();
    ctx.moveTo(startX, foyY2000);
    ctx.lineTo(wallX990, foyY2000);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(wallX1010, foyY2000);
    ctx.lineTo(startX + roomSize, foyY2000);
    ctx.stroke();

    ctx.strokeStyle = "#a855f7"; 
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(startX, foyY0);
    ctx.lineTo(startX, porY2200);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(startX + roomSize, foyY0);
    ctx.lineTo(startX + roomSize, porY2200);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(startX, foyY0);
    ctx.lineTo(startX + roomSize, foyY0);
    ctx.stroke();

    ctx.strokeStyle = "#22c55e"; 
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(startX, porY2200);
    ctx.lineTo(startX + roomSize, porY2200);
    ctx.stroke();
    ctx.setLineDash([]); 

    const doorW = wallX1010 - wallX990;
    const halfDoorW = doorW / 2;
    const slideOffset2D = halfDoorW * state.doorOpenProgress;

    ctx.lineWidth = 3;
    ctx.strokeStyle = "#fbbf24"; 
    ctx.beginPath();
    ctx.moveTo(wallX990 - slideOffset2D, foyY2000);
    ctx.lineTo((wallX990 + halfDoorW) - slideOffset2D, foyY2000);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo((wallX990 + halfDoorW) + slideOffset2D, foyY2000);
    ctx.lineTo(wallX1010 + slideOffset2D, foyY2000);
    ctx.stroke();

    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 9px monospace";
    ctx.fillText("BRASS SLIDING DOORS", wallX990 - 35, foyY2000 - 15);
    ctx.fillStyle = "#fb923c";
    ctx.fillText("EXPANDED PORCH (ALWAYS OPEN NORTH)", startX + 15, porY2200 + 15);

    // West Wall (X = 0): Grand Red Frame Doorway (990..1010 ft) & Grand Tea Room Sign (984..988 ft)
    const westDoorTopY = mapY(1010);
    const westDoorBottomY = mapY(990);
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(startX, westDoorTopY);
    ctx.lineTo(startX, westDoorBottomY);
    ctx.stroke();

    const signTop2D = mapY(GRAND_TEA_ROOM_SIGN_SPEC.endFromSouthFeet);
    const signBottom2D = mapY(GRAND_TEA_ROOM_SIGN_SPEC.startFromSouthFeet);
    const signH2D = Math.max(6, signBottom2D - signTop2D);
    drawGrandTeaRoomSign(ctx, startX + 3, signTop2D, signH2D, signH2D, wireframe, false);
    ctx.fillStyle = "#fde047";
    ctx.font = "bold 8px monospace";
    ctx.fillText("GRAND TEA ROOM SIGN (984-988ft)", startX + 14, signBottom2D + 8);

    ctx.fillStyle = "#9ca3af";
    ctx.font = "8px monospace";
    for (let val = 0; val <= 2000; val += 200) {
      const pos = mapX(val);
      ctx.fillText(`${val}ft`, pos - 10, foyY0 + 12);
      ctx.fillText(`${val}ft`, pos - 10, foyY2000 - 4);
    }

    localTicks.forEach((tick: TickItem) => {
      if (tick.collected) return;
      const tx = mapX(tick.x || 0);
      const ty = mapY(tick.y || 0);
      drawEdibleItem(ctx, tx, ty, 5, 0, wireframe, !!tick.isTick);
    });

    const pScaleX = mapX(state.foyerX);
    const pScaleY = mapY(state.foyerY);

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pScaleX, pScaleY);
    if (state.foyerDirection === "North") ctx.lineTo(pScaleX, pScaleY - 20);
    else if (state.foyerDirection === "South") ctx.lineTo(pScaleX, pScaleY + 20);
    else if (state.foyerDirection === "East") ctx.lineTo(pScaleX + 20, pScaleY);
    else if (state.foyerDirection === "West") ctx.lineTo(pScaleX - 20, pScaleY);
    ctx.stroke();

    drawCraftedOpossum2D(ctx, pScaleX, pScaleY, selectedOpossum);

    ctx.fillStyle = defaultRider.skinColor;
    ctx.beginPath();
    ctx.arc(pScaleX, pScaleY, 6, 0, Math.PI * 2);
    ctx.fill();

  } else {
    // ==================== COURSE/STANDARD LEVEL 2D WORLD VIEW ====================
    const roadWidth = 180;
    const roadCenter = width / 2;
    const isCropField2D = isCropFieldPlaceId(currentLevel.placeId || "") || isVegetableFieldPlaceId(currentLevel.placeId || "");

    if (isCropField2D && !wireframe) {
      // Spread-out crop plots on left & right shoulders
      const cropPalette: Record<string, string> = {
        wheat_field: "#a16207",
        corn_field: "#166534",
        barley_field: "#b45309",
        rice_field: "#0f766e",
        oats_field: "#4d7c0f",
        sorghum_field: "#7c2d12",
        rye_field: "#65a30d",
        millet_field: "#ca8a04",
        buckwheat_field: "#9f1239",
        quinoa_field: "#b45309",
        amaranth_field: "#881337",
        spelt_field: "#854d0e",
        vegetable_field: "#15803d",
        carrot_field: "#15803d",
        potato_field: "#14532d",
        tomato_field: "#166534",
        cabbage_field: "#0d9488",
        onion_field: "#3f6212",
        broccoli_field: "#047857",
        squash_field: "#4d7c0f",
        spinach_field: "#065f46",
        bell_pepper_field: "#15803d"
      };
      const pid = (currentLevel.placeId || "").toLowerCase();
      const fieldTint = cropPalette[pid] || "#3f6212";
      ctx.fillStyle = fieldTint;
      ctx.fillRect(0, 0, roadCenter - roadWidth / 2, height);
      ctx.fillRect(roadCenter + roadWidth / 2, 0, width - (roadCenter + roadWidth / 2), height);

      // 36-color flat triangular slate blocks on the 2D ground path
      const stepPx = 24;
      const numCols = 3;
      const colW = roadWidth / numCols;
      const startRow = Math.floor(state.playerZ / 3);
      const scrollPx = (state.playerZ * 8) % stepPx;
      for (let row = -1; row * stepPx < height + stepPx; row++) {
        const yTop = height - (row * stepPx - scrollPx + 100);
        const yBot = yTop + stepPx;
        const worldRowIdx = startRow + row;
        for (let col = 0; col < numCols; col++) {
          const xL = roadCenter - roadWidth / 2 + col * colW;
          const xR = xL + colW;
          const idx1 = Math.abs((worldRowIdx * 7 + col * 3) % CROP_FIELD_PATH_36_BLOCK_COLORS.length);
          const idx2 = Math.abs((worldRowIdx * 7 + col * 3 + 17) % CROP_FIELD_PATH_36_BLOCK_COLORS.length);
          const c1 = CROP_FIELD_PATH_36_BLOCK_COLORS[idx1];
          const c2 = CROP_FIELD_PATH_36_BLOCK_COLORS[idx2];

          ctx.fillStyle = c1.hex;
          ctx.beginPath();
          ctx.moveTo(xL, yTop);
          ctx.lineTo(xR, yTop);
          ctx.lineTo(xL, yBot);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = c2.hex;
          ctx.beginPath();
          ctx.moveTo(xR, yTop);
          ctx.lineTo(xR, yBot);
          ctx.lineTo(xL, yBot);
          ctx.closePath();
          ctx.fill();
        }

        // 12-inch Red, Gold, Green triangular edge divider stones on both sides
        const edgeColor = CROP_FIELD_BORDER_TRIANGLE_COLORS[Math.abs(worldRowIdx) % 3];
        ctx.fillStyle = edgeColor.hex;
        const triSize = 9;
        // Left shoulder triangle
        ctx.beginPath();
        ctx.moveTo(roadCenter - roadWidth / 2 - triSize, yTop + stepPx * 0.5);
        ctx.lineTo(roadCenter - roadWidth / 2, yTop + stepPx * 0.5 - triSize * 0.6);
        ctx.lineTo(roadCenter - roadWidth / 2, yTop + stepPx * 0.5 + triSize * 0.6);
        ctx.closePath();
        ctx.fill();
        // Right shoulder triangle
        ctx.beginPath();
        ctx.moveTo(roadCenter + roadWidth / 2 + triSize, yTop + stepPx * 0.5);
        ctx.lineTo(roadCenter + roadWidth / 2, yTop + stepPx * 0.5 - triSize * 0.6);
        ctx.lineTo(roadCenter + roadWidth / 2, yTop + stepPx * 0.5 + triSize * 0.6);
        ctx.closePath();
        ctx.fill();
      }
    }

    ctx.strokeStyle = wireframe ? "#22c55e" : (isCropField2D ? "#475569" : "#1e3a1e");
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(roadCenter - roadWidth / 2, 0);
    ctx.lineTo(roadCenter - roadWidth / 2, height);
    ctx.moveTo(roadCenter + roadWidth / 2, 0);
    ctx.lineTo(roadCenter + roadWidth / 2, height);
    ctx.stroke();

    ctx.strokeStyle = wireframe ? "rgba(34, 197, 94, 0.4)" : (isCropField2D ? "rgba(148, 163, 184, 0.55)" : "#15803d");
    ctx.lineWidth = 1;
    ctx.setLineDash([10, 12]);
    ctx.beginPath();
    ctx.moveTo(roadCenter - roadWidth / 6, 0);
    ctx.lineTo(roadCenter - roadWidth / 6, height);
    ctx.moveTo(roadCenter + roadWidth / 6, 0);
    ctx.lineTo(roadCenter + roadWidth / 6, height);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = "rgba(21, 128, 61, 0.15)";
    ctx.lineWidth = 1;
    const gridOffset = (state.playerZ * 3) % 40;
    for (let gy = gridOffset; gy < height; gy += 40) {
      ctx.beginPath();
      ctx.moveTo(roadCenter - roadWidth / 2, gy);
      ctx.lineTo(roadCenter + roadWidth / 2, gy);
      ctx.stroke();
    }

    localTicks.forEach((tick) => {
      if (tick.collected) return;
      const screenY = height - (((tick.z || 0) - state.playerZ) * 8) - 100;
      if (screenY < -10 || screenY > height + 10) return;
      const screenX = roadCenter + (tick.lane || 0) * (roadWidth / 3);
      drawEdibleItem(ctx, screenX, screenY, 6, currentLevel.id, wireframe, !!tick.isTick);
    });

    localObstacles.forEach((obs) => {
      const screenY = height - ((obs.z - state.playerZ) * 8) - 100;
      if (screenY < -20 || screenY > height + 20) return;
      const screenX = roadCenter + obs.lane * (roadWidth / 3);
      if (wireframe) {
        ctx.strokeStyle = "#4ade80";
        ctx.strokeRect(screenX - 10, screenY - 5, 20, 10);
      } else if (obs.type === "triangular_stone_fence") {
        // 3 stacked triangular slate blocks in 2D view
        ctx.fillStyle = "#64748b";
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1;
        for (let t = 0; t < 3; t++) {
          const tx = screenX - 10 + t * 10;
          ctx.beginPath();
          ctx.moveTo(tx, screenY - 6);
          ctx.lineTo(tx - 6, screenY + 5);
          ctx.lineTo(tx + 6, screenY + 5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      } else if (obs.type === "stone_platform") {
        const preset = (obs as any).colorPreset || { fill: "#64748b", stroke: "#334155" };
        ctx.fillStyle = preset.fill;
        ctx.strokeStyle = preset.stroke;
        ctx.lineWidth = 2;
        ctx.fillRect(screenX - 18, screenY - 12, 36, 24);
        ctx.strokeRect(screenX - 18, screenY - 12, 36, 24);
      } else {
        ctx.fillStyle = obs.type === "fence" ? "#d97706" : (obs.type === "rock" ? "#6b7280" : "#16a34a");
        ctx.fillRect(screenX - 12, screenY - 6, 24, 12);
      }
    });

    localOpponents.forEach((opp) => {
      const screenY = height - ((opp.z - state.playerZ) * 8) - 100;
      if (screenY < -25 || screenY > height + 25) return;
      const screenX = roadCenter + opp.lane * (roadWidth / 3);
      const isMaliciousWhite = opp.wildMooseCohort === "malicious_white" || Boolean(opp.wildWhiteVariantId);
      if (wireframe) {
        ctx.strokeStyle = opp.mooseName === "Angelica" ? "#fde047" : (isMaliciousWhite ? "#f8fafc" : "#f43f5e");
        ctx.strokeRect(screenX - 14, screenY - 14, 28, 28);
      } else {
        if (isMaliciousWhite) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(screenX - 14, screenY - 14, 28, 28);
          ctx.strokeStyle = "#dc2626";
          ctx.lineWidth = 2;
          ctx.strokeRect(screenX - 14, screenY - 14, 28, 28);
          // Gender-distinct muzzle/hoof blueprint marker: Pink for Cow, Brown/Cream for Bull
          ctx.fillStyle = opp.mooseType === "Cow" ? "#f472b6" : "#6f4e37";
          ctx.fillRect(screenX - 14, screenY - 14, 7, 7);
          ctx.fillStyle = "#111827";
          ctx.font = "bold 8px monospace";
          ctx.fillText(`W${opp.mooseType[0]}`, screenX - 5, screenY + 3);
        } else {
          ctx.fillStyle = opp.mooseName === "Angelica" ? (opp.isCleaning ? "#fde047" : "#ffffff") : "#ef4444";
          ctx.fillRect(screenX - 14, screenY - 14, 28, 28);
          ctx.fillStyle = opp.mooseName === "Angelica" ? "#000" : "#fff";
          ctx.font = "8px monospace";
          ctx.fillText(opp.mooseName === "Angelica" ? "A" : opp.mooseType[0], screenX - 3, screenY + 3);
        }
      }
    });

    // Draw Animals (Wildlife)
    localAnimals.forEach((animal) => {
      const relZ = animal.z - state.playerZ;
      if (relZ < -10 || relZ > 150) return;

      const screenX = roadCenter + (animal.lane * 4 + (animal.xOffset || 0)) * (roadWidth / 12);
      const screenY = height - 100 - (relZ * 4); // mapping depth to Y for orthographic-ish 2D

      if (wireframe) {
        ctx.strokeStyle = "#4ade80";
        ctx.strokeRect(screenX - 10, screenY - 10, 20, 20);
      } else {
        if (animal.species === "feral_pig") {
          // Authentic Feral Pig 2D Blueprint (Body, Snout, Ears, and Tusks for Boars)
          const baseCol = animal.coatColor || "#5C3A21";
          const secCol = animal.secondaryColor || "#3E2715";
          const isSmashed = animal.state === "smashed";
          const isStunned = animal.state === "stunned";

          ctx.save();
          if (isSmashed) {
            ctx.translate(screenX, screenY);
            ctx.scale(1.3, 0.25);
            ctx.translate(-screenX, -screenY);
          } else if (isStunned) {
            const dazeWobble = Math.sin(Date.now() * 0.018 + animal.id) * 0.14;
            ctx.translate(screenX, screenY);
            ctx.rotate(dazeWobble);
            ctx.translate(-screenX, -screenY);
          }
          
          const strideWave = animal.gaitPhase !== undefined ? Math.sin(animal.gaitPhase) : 0;
          const isMoving = !isSmashed && !isStunned && (animal.speed || 0) > 0.3;
          const bobX = isMoving ? strideWave * 1.4 : 0;
          const facingX = Math.sign(animal.vx || 0) * 1.6;

          ctx.fillStyle = baseCol;
          ctx.beginPath();
          ctx.ellipse(screenX + bobX * 0.5, screenY, 11, 7, 0, 0, Math.PI * 2);
          ctx.fill();

          // Head & Snout
          ctx.fillStyle = secCol;
          ctx.beginPath();
          ctx.arc(screenX + facingX, screenY - 6 + (isMoving ? Math.cos(animal.gaitPhase || 0) * 0.8 : 0), 5, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.fillStyle = "#D48888"; // Pig snout pink
          ctx.beginPath();
          ctx.ellipse(screenX + facingX * 1.2, screenY - 9, 3, 2, 0, 0, Math.PI * 2);
          ctx.fill();

          // Ivory tusks for Boar
          if (animal.gender === "Boar") {
            ctx.fillStyle = "#FFFBF0";
            ctx.beginPath();
            ctx.moveTo(screenX - 4 + facingX, screenY - 8);
            ctx.lineTo(screenX - 7 + facingX, screenY - 11);
            ctx.lineTo(screenX - 3 + facingX, screenY - 9);
            ctx.moveTo(screenX + 4 + facingX, screenY - 8);
            ctx.lineTo(screenX + 7 + facingX, screenY - 11);
            ctx.lineTo(screenX + 3 + facingX, screenY - 9);
            ctx.fill();
          }

          ctx.restore();
        } else if (animal.species === "monkey") {
          ctx.fillStyle = "#78350f";
          ctx.beginPath();
          ctx.arc(screenX, screenY, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#fde68a";
          ctx.beginPath();
          ctx.arc(screenX, screenY - 1, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#78350f";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(screenX, screenY + 6);
          ctx.quadraticCurveTo(screenX + 8, screenY + 12, screenX + 5, screenY + 16);
          ctx.stroke();
        } else if (animal.species === "goat") {
          drawGoatCameo2D(ctx, screenX, screenY, animal);
        } else {
          ctx.fillStyle = animal.species === "owl" ? "#451a03" : "#22c55e";
          ctx.beginPath();
          ctx.arc(screenX, screenY, 8, 0, Math.PI * 2);
          ctx.fill();
          if (animal.species === "owl") {
             ctx.fillStyle = "#fde047";
             ctx.beginPath();
             ctx.arc(screenX - 3, screenY - 2, 2, 0, Math.PI * 2);
             ctx.arc(screenX + 3, screenY - 2, 2, 0, Math.PI * 2);
             ctx.fill();
          }
        }
      }
    });

    const plX = roadCenter + state.visualLaneX * (roadWidth / 12);
    const plY = height - 100 - state.playerY * 4;

    drawCraftedOpossum2D(ctx, plX, plY, selectedOpossum);

    ctx.fillStyle = defaultRider.skinColor;
    ctx.beginPath();
    ctx.arc(plX, plY, 7, 0, Math.PI * 2);
    ctx.fill();

    const opossumProfile2D = resolveOpossumVisualProfile(selectedOpossum);
    ctx.strokeStyle = opossumProfile2D.tailColor;
    ctx.lineWidth = Math.max(2, opossumProfile2D.tailWidth * 0.55);
    ctx.beginPath();
    ctx.moveTo(plX, plY + 25);
    ctx.quadraticCurveTo(plX - 15 * opossumProfile2D.tailLengthScale, plY + 40, plX - 5, plY + 45 * opossumProfile2D.tailLengthScale);
    ctx.stroke();
  }
}

/**
 * Renders the Standard Level (Course) 3D perspective.
 */
export function renderStandardLevel(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  horizonY: number,
  focalLength: number,
  cameraX: number,
  cameraY: number,
  cameraZ: number,
  localTicks: TickItem[],
  localObstacles: ObstacleItem[],
  localOpponents: Opponent[],
  localAnimals: AnimalItem[],
  currentLevel: GameLevel,
  wireframe: boolean,
  viewMode: GameViewMode,
  selectedOpossum: OpossumCharacter,
  defaultRider: RiderCharacter,
  playerY: number,
  project3D: (x: number, y: number, z: number, cx: number, cy: number, cz: number, fl: number, w: number, h: number, hy: number) => { x: number, y: number, scale: number, visible: boolean },
  gameState: any
) {
  // Determine active place definition from placeId for dynamic lighting & visuals
  const activePlace: PlaceDefinition | undefined = currentLevel.placeId ? INITIAL_PLACES[currentLevel.placeId] : undefined;
  // Determine if active place is an artistic simulated mine
  const isMine = currentLevel.placeId && currentLevel.placeId.startsWith("simulated_");

  // Dynamic relative lighting level (1.0 = baseline, custom lighting can scale smoothly)
  const arenaLighting = activePlace?.lightingLevel ?? 1.0;

  // 1. Draw Sky or Tunnel Ceiling
  if (isMine) {
    if (currentLevel.placeId === "simulated_emerald_mine") {
      ctx.fillStyle = activePlace?.skyColor || "#000000"; // Black ceiling
      ctx.fillRect(0, 0, width, horizonY);
    } else if (currentLevel.placeId === "simulated_diamond_mine") {
      // Shimmering dark indigo diamond ceiling with starry shine
      const ceilingGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      ceilingGrad.addColorStop(0, activePlace?.skyColor || "#082f49");
      ceilingGrad.addColorStop(1, activePlace?.horizonColor || "#020617");
      ctx.fillStyle = ceilingGrad;
      ctx.fillRect(0, 0, width, horizonY);
      
      // Starry diamond glints
      ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
      for (let i = 0; i < 20; i++) {
        const cx = (i * 179 + 30) % width;
        const cy = (i * 97 + 10) % horizonY;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 3);
        ctx.lineTo(cx + 3, cy);
        ctx.lineTo(cx, cy + 3);
        ctx.lineTo(cx - 3, cy);
        ctx.closePath();
        ctx.fill();
      }
    } else if (currentLevel.placeId === "simulated_salt_mine") {
      // Salt-white ceiling
      ctx.fillStyle = activePlace?.skyColor || "#f8fafc";
      ctx.fillRect(0, 0, width, horizonY);
    } else {
      // Gold and Silver mines: Stone ceiling with warm support beams
      const stoneGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      stoneGrad.addColorStop(0, activePlace?.skyColor || "#1c1917");
      stoneGrad.addColorStop(1, activePlace?.horizonColor || "#292524");
      ctx.fillStyle = stoneGrad;
      ctx.fillRect(0, 0, width, horizonY);
      
      // Arc support contours
      ctx.strokeStyle = currentLevel.placeId === "simulated_gold_mine" ? "rgba(234, 179, 8, 0.25)" : "rgba(148, 163, 184, 0.25)";
      ctx.lineWidth = 3;
      for (let i = 0; i < width; i += 160) {
        ctx.beginPath();
        ctx.arc(i + 80, horizonY, 70, Math.PI, 2 * Math.PI);
        ctx.stroke();
      }
    }
  } else if (!wireframe && Boolean(currentLevel.placeId?.startsWith("ai_gen_")) && Boolean(currentLevel.visuals?.isGeminiSky)) {
    // Dedicated Gemini AI Custom Sky Mode (strictly isolated so local starry night skies remain untouched)
    renderGeminiAISky({
      ctx,
      width,
      height,
      horizonY,
      cameraX,
      cameraZ,
      currentLevel,
      gameState
    });
  } else {
    // Standard Local Sky - Preserves artistic local starry night skies & place palettes untouched
    const isOrchard = currentLevel.placeId === "the_grand_orchard";
    const skyColor = currentLevel.visuals?.skyColor || activePlace?.skyColor || (isOrchard ? "#0c4a6e" : (wireframe ? "#052e16" : "#022c22"));
    const horizonColor = currentLevel.visuals?.horizonColor || activePlace?.horizonColor || (isOrchard ? "#0ea5e9" : (wireframe ? "#052e16" : "#064e3b"));
    
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, skyColor);
    skyGrad.addColorStop(1, horizonColor);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, horizonY);

    // Stars / garden fireflies
    ctx.fillStyle = activePlace?.fireflyColor || ((wireframe || isOrchard) ? "rgba(255, 255, 255, 0.4)" : "#4ade80");
    for (let i = 0; i < 30; i++) {
      const fx = ((i * 123 + 20) % width);
      const fy = ((i * 456) % (horizonY));
      ctx.beginPath();
      ctx.arc(fx, fy, isOrchard ? 2 : 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Draw Dynamic Scenery Objects
  if (!isMine) {
    const isOrchard = currentLevel.placeId === "the_grand_orchard";
    const sceneryList = Array.isArray(currentLevel.visuals?.scenery) ? currentLevel.visuals.scenery : [];
    const sceneryCount = isOrchard ? 8 : Math.max(4, Math.min(8, sceneryList.length * 2 || 4));
    const parallaxShift = -cameraX * 4.0;
    for (let i = 0; i < sceneryCount; i++) {
      const rawX = i * (width / sceneryCount) + 50 + parallaxShift;
      const sx = ((rawX % width) + width) % width;
      const sy = horizonY;
      ctx.save();
      if (isOrchard) {
        // Fancy Houses for Orchard
        ctx.fillStyle = "#f8fafc"; // White stone
        ctx.fillRect(sx - 30, sy - 40, 60, 40);
        ctx.fillStyle = "#1e293b"; // Dark roof
        ctx.beginPath();
        ctx.moveTo(sx - 35, sy - 40);
        ctx.lineTo(sx, sy - 60);
        ctx.lineTo(sx + 35, sy - 40);
        ctx.closePath();
        ctx.fill();
      } else if (sceneryList.length > 0) {
        const tag = String(sceneryList[i % sceneryList.length] || "").toLowerCase();
        const scaleH = 0.8 + ((i * 37) % 5) * 0.12;
        if (/pillar|column|basalt|monolith|tor/.test(tag)) {
          // Stepped basalt/mineral columns
          ctx.fillStyle = "rgba(15, 23, 42, 0.58)";
          ctx.fillRect(sx - 18, sy - 58 * scaleH, 14, 58 * scaleH);
          ctx.fillRect(sx - 4, sy - 74 * scaleH, 16, 74 * scaleH);
          ctx.fillRect(sx + 12, sy - 46 * scaleH, 12, 46 * scaleH);
        } else if (/mist|fog|steam|cloud|vapor/.test(tag)) {
          // Soft translucent mist bank hugging horizon
          const mistGrad = ctx.createRadialGradient(sx, sy - 14, 6, sx, sy - 14, 58);
          mistGrad.addColorStop(0, "rgba(226, 232, 240, 0.28)");
          mistGrad.addColorStop(1, "rgba(226, 232, 240, 0)");
          ctx.fillStyle = mistGrad;
          ctx.beginPath();
          ctx.ellipse(sx, sy - 14, 58, 20, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (/arch|bridge|gate|citadel|dome|tower/.test(tag)) {
          // Sculpted stone arch / horizon structure
          ctx.strokeStyle = "rgba(30, 41, 59, 0.65)";
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.arc(sx, sy, 36 * scaleH, Math.PI, 2 * Math.PI);
          ctx.stroke();
        } else if (/crystal|quartz|spire|shard|obsidian/.test(tag)) {
          // Faceted crystalline spire cluster
          ctx.fillStyle = "rgba(99, 102, 241, 0.38)";
          ctx.beginPath();
          ctx.moveTo(sx - 14, sy);
          ctx.lineTo(sx - 2, sy - 72 * scaleH);
          ctx.lineTo(sx + 10, sy);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "rgba(167, 139, 250, 0.34)";
          ctx.beginPath();
          ctx.moveTo(sx + 2, sy);
          ctx.lineTo(sx + 18, sy - 52 * scaleH);
          ctx.lineTo(sx + 28, sy);
          ctx.closePath();
          ctx.fill();
        } else if (/tree|canopy|flora|fern|pine|redwood|grove|forest|bamboo/.test(tag)) {
          // Organic layered canopy silhouette
          ctx.fillStyle = "rgba(6, 78, 59, 0.55)";
          ctx.fillRect(sx - 4, sy - 28 * scaleH, 8, 28 * scaleH);
          ctx.beginPath();
          ctx.arc(sx, sy - 42 * scaleH, 24 * scaleH, 0, Math.PI * 2);
          ctx.arc(sx - 14, sy - 32 * scaleH, 16 * scaleH, 0, Math.PI * 2);
          ctx.arc(sx + 14, sy - 32 * scaleH, 16 * scaleH, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Natural geological cliff / ridge bluff
          ctx.fillStyle = "rgba(15, 23, 42, 0.45)";
          ctx.beginPath();
          ctx.moveTo(sx - 48, sy);
          ctx.lineTo(sx - 18, sy - 46 * scaleH);
          ctx.lineTo(sx + 8, sy - 58 * scaleH);
          ctx.lineTo(sx + 44, sy);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  // 2. Custom Ground & Wall Renderers
  const leftLimitX = -6;
  const rightLimitX = 6;
  const isCropField = isCropFieldPlaceId(currentLevel.placeId || "") || isVegetableFieldPlaceId(currentLevel.placeId || "");
  const isWilderness = isWildernessPlaceId(currentLevel.placeId || "");

  if (currentLevel.placeId === "the_grand_orchard") {
    // Draw lush orchard ground
    const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
    groundGrad.addColorStop(0, activePlace?.groundColor || "#365314");
    groundGrad.addColorStop(1, "#1a2e05");
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, horizonY, width, height - horizonY);
  } else if (isCropField && !wireframe) {
    const pid = (currentLevel.placeId || "").toLowerCase();
    // Spread-out agricultural field ground backdrop
    const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
    groundGrad.addColorStop(0, pid === "rice_field" ? "#064e3b" : "#365314");
    groundGrad.addColorStop(1, pid === "rice_field" ? "#022c22" : "#1a2e05");
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, horizonY, width, height - horizonY);

    // Ground-oriented 36-color flat triangular slate stone path + 12-inch Red/Gold/Green border triangles + functional crop rows + autonomous solar robotics
    const segDist = 6;
    const laneXs = [-6, -2, 2, 6];
    for (let zVal = Math.floor((cameraZ + 144) / segDist) * segDist; zVal >= Math.floor(cameraZ / segDist) * segDist; zVal -= segDist) {
      const relZStart = zVal - cameraZ;
      if (relZStart <= 0.1) continue;

      const pOuterL = project3D(-19, 0, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pOuterR = project3D(19, 0, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pLNext = project3D(-19, 0, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pRNext = project3D(19, 0, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);

      if (!pOuterL.visible || !pLNext.visible) continue;

      // Spread-out Crop Fields on left & right shoulders of the path
      const segIdx = Math.floor(zVal / segDist);
      const drawCropSide = (sideSign: -1 | 1) => {
        const innerX = sideSign * 6.5;
        const outerX = sideSign * 18.5;
        const pInStart = project3D(innerX, 0, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
        const pOutStart = project3D(outerX, 0, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
        const pInEnd = project3D(innerX, 0, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
        const pOutEnd = project3D(outerX, 0, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
        if (!pInStart.visible || !pOutStart.visible || !pInEnd.visible || !pOutEnd.visible) return;

        // Soil / paddy plot base
        ctx.fillStyle = pid === "rice_field"
          ? (segIdx % 2 === 0 ? "#0f766e" : "#115e59")
          : (segIdx % 2 === 0 ? "#3f2e18" : "#4a371e");
        ctx.beginPath();
        ctx.moveTo(pInStart.x, pInStart.y);
        ctx.lineTo(pOutStart.x, pOutStart.y);
        ctx.lineTo(pOutEnd.x, pOutEnd.y);
        ctx.lineTo(pInEnd.x, pInEnd.y);
        ctx.closePath();
        ctx.fill();

        // Crop & Vegetable stalks differentiated per subarena
        const isVeg = isVegetableFieldPlaceId(pid);
        const stalkH = (
          pid === "corn_field" ? 1.85 :
          pid === "sorghum_field" || pid === "amaranth_field" ? 1.55 :
          pid === "tomato_field" ? 1.35 :
          pid === "rye_field" || pid === "quinoa_field" || pid === "spelt_field" ? 1.25 :
          pid === "rice_field" || pid === "spinach_field" || pid === "cabbage_field" ? 0.65 :
          isVeg ? 0.85 : 1.05
        );
        const rows = [7.6, 10.2, 13.0, 16.0];
        rows.forEach((rx, rIdx) => {
          const worldX = sideSign * rx;
          const stalkZ = zVal + segDist * 0.5;
          const pBase = project3D(worldX, 0, stalkZ, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
          const pTop = project3D(worldX + Math.sin((stalkZ + rIdx) * 0.4) * 0.15, stalkH, stalkZ, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
          if (!pBase.visible || !pTop.visible) return;
          const sc = pBase.scale * 0.15;

          ctx.strokeStyle = pid === "wheat_field" ? "#ca8a04"
            : pid === "corn_field" ? "#15803d"
            : pid === "barley_field" ? "#d97706"
            : pid === "rice_field" ? "#22c55e"
            : pid === "oats_field" ? "#65a30d"
            : pid === "rye_field" ? "#65a30d"
            : pid === "millet_field" ? "#eab308"
            : pid === "buckwheat_field" ? "#9f1239"
            : pid === "quinoa_field" ? "#b45309"
            : pid === "amaranth_field" ? "#be123c"
            : pid === "spelt_field" ? "#a16207"
            : isVeg ? "#15803d"
            : "#84cc16";
          ctx.lineWidth = Math.max(1.2, (isVeg ? 5.2 : 4.5) * sc);
          ctx.beginPath();
          ctx.moveTo(pBase.x, pBase.y);
          ctx.lineTo(pTop.x, pTop.y);
          ctx.stroke();

          // Grain head / panicle / vegetable produce crown
          ctx.fillStyle = pid === "wheat_field" ? "#facc15"
            : pid === "corn_field" ? "#fde047"
            : pid === "barley_field" ? "#fbbf24"
            : pid === "rice_field" ? "#bef264"
            : pid === "oats_field" ? "#fde68a"
            : pid === "rye_field" ? "#d9f99d"
            : pid === "millet_field" ? "#fde047"
            : pid === "buckwheat_field" ? "#fce7f3"
            : pid === "quinoa_field" ? "#fb7185"
            : pid === "amaranth_field" ? "#e11d48"
            : pid === "spelt_field" ? "#f59e0b"
            : pid === "carrot_field" ? "#f97316"
            : pid === "potato_field" ? "#fde68a"
            : pid === "tomato_field" ? "#ef4444"
            : pid === "cabbage_field" ? "#2dd4bf"
            : pid === "onion_field" ? "#e9d5ff"
            : pid === "broccoli_field" ? "#059669"
            : pid === "squash_field" ? "#f59e0b"
            : pid === "spinach_field" ? "#10b981"
            : pid === "bell_pepper_field" ? (rIdx % 3 === 0 ? "#ef4444" : rIdx % 3 === 1 ? "#facc15" : "#22c55e")
            : "#dc2626";
          ctx.beginPath();
          ctx.ellipse(pTop.x, pTop.y, Math.max(1.5, (isVeg ? 5.2 : 4) * sc), Math.max(2, (isVeg ? 5.2 : 6) * sc), 0, 0, Math.PI * 2);
          ctx.fill();
        });

        // Ethical Autonomous Solar Farm Rover every 48 meters (alternating sides)
        if (segIdx % 8 === 0 && ((segIdx / 8) % 2 === 0 ? sideSign === -1 : sideSign === 1)) {
          const roverProj = project3D(sideSign * 10.5, 0, zVal + segDist * 0.5, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
          if (roverProj.visible) {
            const rs = roverProj.scale * 0.15;
            // Chassis
            ctx.fillStyle = "#e2e8f0";
            ctx.fillRect(roverProj.x - 22 * rs, roverProj.y - 16 * rs, 44 * rs, 12 * rs);
            // Solar panel array on top
            ctx.fillStyle = "#1d4ed8";
            ctx.fillRect(roverProj.x - 24 * rs, roverProj.y - 24 * rs, 48 * rs, 7 * rs);
            ctx.strokeStyle = "#93c5fd";
            ctx.lineWidth = Math.max(1, rs);
            ctx.strokeRect(roverProj.x - 24 * rs, roverProj.y - 24 * rs, 48 * rs, 7 * rs);
            // Cyan sensor beacon & wheels
            ctx.fillStyle = "#38bdf8";
            ctx.beginPath();
            ctx.arc(roverProj.x, roverProj.y - 27 * rs, Math.max(1.5, 3.5 * rs), 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#0f172a";
            ctx.beginPath();
            ctx.arc(roverProj.x - 14 * rs, roverProj.y - 3 * rs, Math.max(1.5, 5 * rs), 0, Math.PI * 2);
            ctx.arc(roverProj.x + 14 * rs, roverProj.y - 3 * rs, Math.max(1.5, 5 * rs), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      };

      drawCropSide(-1);
      drawCropSide(1);

      // Flat Triangular Slate Stone Blocks (36-color palette including Caramel) across all 3 path lanes
      for (let laneIdx = 0; laneIdx < 3; laneIdx++) {
        const xA = laneXs[laneIdx];
        const xB = laneXs[laneIdx + 1];
        const pBL = project3D(xA, 0, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
        const pBR = project3D(xB, 0, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
        const pTL = project3D(xA, 0, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
        const pTR = project3D(xB, 0, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);

        if (!pBL.visible || !pBR.visible || !pTL.visible || !pTR.visible) continue;

        const cIdx1 = Math.abs((segIdx * 5 + laneIdx * 11) % CROP_FIELD_PATH_36_BLOCK_COLORS.length);
        const cIdx2 = Math.abs((segIdx * 5 + laneIdx * 11 + 19) % CROP_FIELD_PATH_36_BLOCK_COLORS.length);
        const swatch1 = CROP_FIELD_PATH_36_BLOCK_COLORS[cIdx1];
        const swatch2 = CROP_FIELD_PATH_36_BLOCK_COLORS[cIdx2];

        // Triangle 1 (bottom-left -> bottom-right -> top-left)
        ctx.fillStyle = swatch1.hex;
        ctx.beginPath();
        ctx.moveTo(pBL.x, pBL.y);
        ctx.lineTo(pBR.x, pBR.y);
        ctx.lineTo(pTL.x, pTL.y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = swatch1.strokeHex;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Triangle 2 (bottom-right -> top-right -> top-left)
        ctx.fillStyle = swatch2.hex;
        ctx.beginPath();
        ctx.moveTo(pBR.x, pBR.y);
        ctx.lineTo(pTR.x, pTR.y);
        ctx.lineTo(pTL.x, pTL.y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = swatch2.strokeHex;
        ctx.stroke();
      }

      // 12-inch (0.3048m) Triangular Red, Gold, and Green Edge Divider Stones on Both Sides of Path
      const subSteps = 3;
      const subStepLen = segDist / subSteps;
      for (let s = 0; s < subSteps; s++) {
        const edgeZ = zVal + s * subStepLen;
        const borderColor = CROP_FIELD_BORDER_TRIANGLE_COLORS[Math.abs(segIdx * subSteps + s) % 3];
        [-1, 1].forEach((sideSign) => {
          const innerEdgeX = sideSign * 6.0;
          const outerEdgeX = sideSign * 6.3048; // 12 inches wide triangular stone divider
          const pInnerA = project3D(innerEdgeX, 0.04, edgeZ, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
          const pInnerB = project3D(innerEdgeX, 0.04, edgeZ + subStepLen * 0.85, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
          const pPeak = project3D(outerEdgeX, 0.14, edgeZ + subStepLen * 0.425, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
          if (pInnerA.visible && pInnerB.visible && pPeak.visible) {
            ctx.fillStyle = borderColor.hex;
            ctx.strokeStyle = borderColor.strokeHex;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pInnerA.x, pInnerA.y);
            ctx.lineTo(pInnerB.x, pInnerB.y);
            ctx.lineTo(pPeak.x, pPeak.y);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        });
      }
    }
  } else if (isMine && !wireframe) {
    // Draw solid back floor/walls space below horizon
    if (currentLevel.placeId === "simulated_emerald_mine") {
      ctx.fillStyle = activePlace?.groundColor || "#022c22";
    } else if (currentLevel.placeId === "simulated_diamond_mine") {
      ctx.fillStyle = activePlace?.groundColor || "#0f172a";
    } else if (currentLevel.placeId === "simulated_salt_mine") {
      ctx.fillStyle = activePlace?.groundColor || "#cbd5e1";
    } else {
      ctx.fillStyle = activePlace?.groundColor || "#1c1917";
    }
    ctx.fillRect(0, horizonY, width, height - horizonY);

    // Render floor checks and side walls in 3D segments (back-to-front depth buffering)
    const segDist = 12;
    for (let zVal = Math.floor((cameraZ + 120) / segDist) * segDist; zVal >= Math.floor(cameraZ / segDist) * segDist; zVal -= segDist) {
      const relZStart = zVal - cameraZ;
      if (relZStart <= 0.1) continue;

      const pLStart = project3D(leftLimitX, 0, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pRStart = project3D(rightLimitX, 0, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pLEnd = project3D(leftLimitX, 0, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pREnd = project3D(rightLimitX, 0, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);

      if (!pLStart.visible || !pLEnd.visible) continue;

      const checkAlt = Math.floor(zVal / segDist) % 2 === 0;

      // Draw perspective track floor tile
      if (currentLevel.placeId === "simulated_gold_mine" || currentLevel.placeId === "simulated_silver_mine") {
        ctx.fillStyle = checkAlt ? "#fef3c7" : "#312e81"; // cream & indigo flooring
      } else if (currentLevel.placeId === "simulated_emerald_mine") {
        ctx.fillStyle = checkAlt ? "#a7f3d0" : "#064e3b"; // green flooring
      } else if (currentLevel.placeId === "simulated_diamond_mine") {
        ctx.fillStyle = "rgba(255, 255, 255, 0.85)"; // white ceramic glass
      } else if (currentLevel.placeId === "simulated_salt_mine") {
        ctx.fillStyle = "#ffffff"; // pristine white ceramic
      }

      ctx.beginPath();
      ctx.moveTo(pLStart.x, pLStart.y);
      ctx.lineTo(pRStart.x, pRStart.y);
      ctx.lineTo(pREnd.x, pREnd.y);
      ctx.lineTo(pLEnd.x, pLEnd.y);
      ctx.closePath();
      ctx.fill();

      // Small rainbow circles on diamond glass floor (2 inches, spaced 6 inches)
      if (currentLevel.placeId === "simulated_diamond_mine") {
        ctx.strokeStyle = checkAlt ? "#f43f5e" : "#06b6d4";
        ctx.lineWidth = 1;
        ctx.beginPath();
        const centerFloorX = (pLStart.x + pRStart.x) / 2;
        const centerFloorY = (pLStart.y + pRStart.y) / 2;
        ctx.arc(centerFloorX, centerFloorY, 6 * pLStart.scale, 0, 2 * Math.PI);
        ctx.stroke();
      }

      // Project top of 25ft wall panels
      const wallHeight = 5.0; // wall scale
      const pLStartTop = project3D(leftLimitX, wallHeight, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pLEndTop = project3D(leftLimitX, wallHeight, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pRStartTop = project3D(rightLimitX, wallHeight, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pREndTop = project3D(rightLimitX, wallHeight, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);

      // LEFT WALL
      ctx.beginPath();
      ctx.moveTo(0, pLStartTop.y);
      ctx.lineTo(pLStartTop.x, pLStartTop.y);
      ctx.lineTo(pLStart.x, pLStart.y);
      ctx.lineTo(0, pLStart.y);
      ctx.closePath();
      if (currentLevel.placeId === "simulated_gold_mine" || currentLevel.placeId === "simulated_silver_mine") {
        ctx.fillStyle = "#292524"; // stone block
      } else if (currentLevel.placeId === "simulated_emerald_mine") {
        ctx.fillStyle = "#34d399"; // light green
      } else if (currentLevel.placeId === "simulated_diamond_mine") {
        ctx.fillStyle = "#0284c7"; // diamond sky-blue
      } else if (currentLevel.placeId === "simulated_salt_mine") {
        ctx.fillStyle = checkAlt ? "#ffffff" : "#0f172a"; // white & black salt blocks
      }
      ctx.fill();

      // RIGHT WALL
      ctx.beginPath();
      ctx.moveTo(width, pRStartTop.y);
      ctx.lineTo(pRStartTop.x, pRStartTop.y);
      ctx.lineTo(pRStart.x, pRStart.y);
      ctx.lineTo(width, pRStart.y);
      ctx.closePath();
      ctx.fill();

      // Embedded glistening ores and symbols on walls
      const sc = pLStart.scale;
      if (currentLevel.placeId === "simulated_gold_mine") {
        // Glowing gold ore
        ctx.fillStyle = "#eab308";
        ctx.beginPath();
        ctx.arc(pLStart.x - 30 * sc, pLStart.y - 25 * sc, 8 * sc, 0, 2 * Math.PI);
        ctx.arc(pRStart.x + 35 * sc, pRStart.y - 15 * sc, 6 * sc, 0, 2 * Math.PI);
        ctx.fill();

        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(pLStart.x - 30 * sc, pLStart.y - 25 * sc, 3 * sc, 0, 2 * Math.PI);
        ctx.fill();
      } else if (currentLevel.placeId === "simulated_silver_mine") {
        // Glowing silver ore
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath();
        ctx.arc(pLStart.x - 25 * sc, pLStart.y - 18 * sc, 7 * sc, 0, 2 * Math.PI);
        ctx.arc(pRStart.x + 30 * sc, pRStart.y - 28 * sc, 5 * sc, 0, 2 * Math.PI);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(pLStart.x - 25 * sc, pLStart.y - 18 * sc, 2 * sc, 0, 2 * Math.PI);
        ctx.fill();
      } else if (currentLevel.placeId === "simulated_emerald_mine") {
        // Floaty Islands colorful geometry & embossed emerald half spheres
        const shapes = [
          () => { ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(pLStart.x - 40 * sc, pLStart.y - 30 * sc, 10 * sc, 0, 2 * Math.PI); ctx.fill(); },
          () => { ctx.fillStyle = "#a855f7"; ctx.fillRect(pLStart.x - 30 * sc, pLStart.y - 50 * sc, 12 * sc, 12 * sc); },
          () => { ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(pRStart.x + 40 * sc, pRStart.y - 25 * sc); ctx.lineTo(pRStart.x + 52 * sc, pRStart.y - 45 * sc); ctx.lineTo(pRStart.x + 28 * sc, pRStart.y - 45 * sc); ctx.closePath(); ctx.fill(); },
          () => { ctx.fillStyle = "#eab308"; ctx.fillRect(pRStart.x + 32 * sc, pRStart.y - 50 * sc, 18 * sc, 8 * sc); },
          () => { 
            ctx.fillStyle = "#10b981"; 
            ctx.beginPath(); 
            ctx.arc(pLStart.x - 18 * sc, pLStart.y - 22 * sc, 8 * sc, 0, 2 * Math.PI); 
            ctx.fill(); 
            ctx.strokeStyle = "#a7f3d0"; 
            ctx.stroke(); 
          }
        ];
        shapes[Math.floor(zVal / segDist) % shapes.length]();
      } else if (currentLevel.placeId === "simulated_diamond_mine") {
        // Glistening real diamonds on walls
        ctx.fillStyle = "#bae6fd";
        ctx.beginPath();
        const dx = pLStart.x - 25 * sc;
        const dy = pLStart.y - 30 * sc;
        ctx.moveTo(dx, dy - 8 * sc);
        ctx.lineTo(dx + 6 * sc, dy);
        ctx.lineTo(dx, dy + 8 * sc);
        ctx.lineTo(dx - 6 * sc, dy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(dx, dy - 3 * sc);
        ctx.lineTo(dx + 2 * sc, dy);
        ctx.lineTo(dx, dy + 3 * sc);
        ctx.lineTo(dx - 2 * sc, dy);
        ctx.closePath();
        ctx.fill();
      }
    }
  } else if (isWilderness && !wireframe) {
    const pid = (currentLevel.placeId || "").toLowerCase();
    const baseCol = activePlace?.groundColor || activePlace?.colorBase || "#365314";
    const floorGrad = ctx.createLinearGradient(0, horizonY, 0, height);
    floorGrad.addColorStop(0, baseCol);
    floorGrad.addColorStop(1, pid.startsWith("wilderness_cave_") ? "#090d16" : "#0f172a");
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, horizonY, width, height - horizonY);

    // Natural biome trail surface & subtle geological shoulder bands
    const segDist = 10;
    for (let zVal = Math.floor((cameraZ + 130) / segDist) * segDist; zVal >= Math.floor(cameraZ / segDist) * segDist; zVal -= segDist) {
      const relZStart = zVal - cameraZ;
      if (relZStart <= 0.1) continue;
      const pLS = project3D(leftLimitX, 0, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pRS = project3D(rightLimitX, 0, zVal, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pLE = project3D(leftLimitX, 0, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pRE = project3D(rightLimitX, 0, zVal + segDist, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      if (!pLS.visible || !pLE.visible) continue;

      const alt = Math.floor(zVal / segDist) % 2 === 0;
      ctx.fillStyle = pid.startsWith("desert")
        ? (alt ? "rgba(217, 119, 6, 0.25)" : "rgba(180, 83, 9, 0.18)")
        : pid.startsWith("forest")
          ? (alt ? "rgba(22, 101, 52, 0.26)" : "rgba(20, 83, 45, 0.18)")
          : pid.startsWith("plain")
            ? (alt ? "rgba(101, 163, 13, 0.22)" : "rgba(132, 204, 22, 0.14)")
            : pid.startsWith("wilderness_cave_")
              ? (alt ? "rgba(51, 65, 85, 0.42)" : "rgba(30, 41, 59, 0.32)")
              : (alt ? "rgba(100, 116, 139, 0.34)" : "rgba(71, 85, 105, 0.24)");
      ctx.beginPath();
      ctx.moveTo(pLS.x, pLS.y);
      ctx.lineTo(pRS.x, pRS.y);
      ctx.lineTo(pRE.x, pRE.y);
      ctx.lineTo(pLE.x, pLE.y);
      ctx.closePath();
      ctx.fill();
    }
  } else if (!wireframe) {
    const pid = (currentLevel.placeId || "").toLowerCase();
    const isAiArena = pid.startsWith("ai_gen_");
    const groundTop = activePlace?.groundColor || (isAiArena ? `hsl(${currentLevel.colorHue || 200}, 28%, 18%)` : "#14532d");
    const groundBottom = isAiArena ? `hsl(${currentLevel.colorHue || 200}, 35%, 8%)` : "#052e16";
    const floorGrad = ctx.createLinearGradient(0, horizonY, 0, height);
    floorGrad.addColorStop(0, groundTop);
    floorGrad.addColorStop(1, groundBottom);
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, horizonY, width, height - horizonY);
  }

  // 3. Structural Wooden Beams (Portal Framing for Mine Tunnels)
  if (isMine) {
    ctx.strokeStyle = activePlace?.frameColor || "#7c2d12"; // Amber timber wood support
    ctx.lineWidth = 4;
  } else {
    ctx.strokeStyle = activePlace?.frameColor || "#166534";
    ctx.lineWidth = 1.5;
  }

  // Fence posts (omitted in Crop/Vegetable Fields and Wilderness arenas where zero fences are present)
  for (let zPost = Math.floor(cameraZ / 15) * 15; zPost < cameraZ + 150; zPost += 15) {
    const relZ = zPost - cameraZ;
    if (relZ <= 1) continue;
    if ((isCropField || isWilderness) && !wireframe) continue;

    const proj = project3D(-7, 0, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
    const projTop = project3D(-7, 3, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
    const projR = project3D(7, 0, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
    const projRTop = project3D(7, 3, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);

    if (proj.visible && projTop.visible) {
      ctx.beginPath();
      ctx.moveTo(proj.x, proj.y);
      ctx.lineTo(projTop.x, projTop.y);
      ctx.stroke();
    }
    if (projR.visible && projRTop.visible) {
      ctx.beginPath();
      ctx.moveTo(projR.x, projR.y);
      ctx.lineTo(projRTop.x, projRTop.y);
      ctx.stroke();
    }
    // Draw horizontal timber collar overhead inside mine shafts
    if (isMine && projTop.visible && projRTop.visible) {
      ctx.beginPath();
      ctx.moveTo(projTop.x, projTop.y);
      ctx.lineTo(projRTop.x, projRTop.y);
      ctx.stroke();
    }
    // Draw Orchard Elevated Train Track
    if (currentLevel.placeId === "the_grand_orchard") {
      const trackHeight = 9.144; // 30 feet
      const trackWidth = 15.24; // 50 feet
      const pT_L = project3D(-trackWidth / 2, trackHeight, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pT_R = project3D(trackWidth / 2, trackHeight, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      
      // Pillars
      ctx.strokeStyle = "#94a3b8"; // Steel pillars
      ctx.lineWidth = 10 * pT_L.scale;
      const pillarL = project3D(-7, 0, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pillarR = project3D(7, 0, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      
      if (pillarL.visible && pT_L.visible) {
        ctx.beginPath();
        ctx.moveTo(pillarL.x, pillarL.y);
        ctx.lineTo(pT_L.x, pT_L.y);
        ctx.stroke();
      }
      if (pillarR.visible && pT_R.visible) {
        ctx.beginPath();
        ctx.moveTo(pillarR.x, pillarR.y);
        ctx.lineTo(pT_R.x, pT_R.y);
        ctx.stroke();
      }

      // Track platform
      ctx.fillStyle = "#334155";
      const pT_L_Next = project3D(-trackWidth / 2, trackHeight, zPost + 15, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      const pT_R_Next = project3D(trackWidth / 2, trackHeight, zPost + 15, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      if (pT_L.visible && pT_L_Next.visible) {
        ctx.beginPath();
        ctx.moveTo(pT_L.x, pT_L.y);
        ctx.lineTo(pT_R.x, pT_R.y);
        ctx.lineTo(pT_R_Next.x, pT_R_Next.y);
        ctx.lineTo(pT_L_Next.x, pT_L_Next.y);
        ctx.fill();
        
        // Track beams
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 2 * pT_L.scale;
        ctx.beginPath();
        ctx.moveTo(pT_L.x, pT_L.y);
        ctx.lineTo(pT_L_Next.x, pT_L_Next.y);
        ctx.moveTo(pT_R.x, pT_R.y);
        ctx.lineTo(pT_R_Next.x, pT_R_Next.y);
        ctx.stroke();
      }

      // Fancy Houses & Apple Trees on sides
      const sideInterval = 40;
      const hZ = Math.floor(zPost / sideInterval) * sideInterval;
      if (hZ === zPost) {
        [-15, 15].forEach((sideX) => {
          const houseProj = project3D(sideX, 0, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
          if (houseProj.visible) {
            const hs = houseProj.scale;
            // House Base
            ctx.fillStyle = "#f8fafc";
            ctx.fillRect(houseProj.x - 30 * hs, houseProj.y - 40 * hs, 60 * hs, 40 * hs);
            // Roof
            ctx.fillStyle = "#450a0a"; // Dark red brick/tile roof
            ctx.beginPath();
            ctx.moveTo(houseProj.x - 35 * hs, houseProj.y - 40 * hs);
            ctx.lineTo(houseProj.x, houseProj.y - 65 * hs);
            ctx.lineTo(houseProj.x + 35 * hs, houseProj.y - 40 * hs);
            ctx.fill();
            // Windows
            ctx.fillStyle = "#fde047";
            ctx.fillRect(houseProj.x - 20 * hs, houseProj.y - 25 * hs, 10 * hs, 10 * hs);
            ctx.fillRect(houseProj.x + 10 * hs, houseProj.y - 25 * hs, 10 * hs, 10 * hs);
          }
        });
      }

      // Apple Trees
      const treeInterval = 15;
      const tZ = Math.floor(zPost / treeInterval) * treeInterval;
      if (tZ === zPost) {
        [-10, 10].forEach((sideX) => {
          const treeProj = project3D(sideX, 0, zPost, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
          if (treeProj.visible) {
            const ts = treeProj.scale;
            // Trunk
            ctx.fillStyle = "#451a03";
            ctx.fillRect(treeProj.x - 4 * ts, treeProj.y - 20 * ts, 8 * ts, 20 * ts);
            // Leaves
            ctx.fillStyle = "#166534";
            ctx.beginPath();
            ctx.arc(treeProj.x, treeProj.y - 25 * ts, 15 * ts, 0, Math.PI * 2);
            ctx.fill();
            // Apples
            ctx.fillStyle = "#ef4444";
            for (let a = 0; a < 3; a++) {
              ctx.beginPath();
              ctx.arc(treeProj.x + (a - 1) * 6 * ts, treeProj.y - 25 * ts + (a % 2) * 5 * ts, 2 * ts, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        });
      }
    }
  }

  // Lane dividers
  ctx.strokeStyle = wireframe ? "#22c55e" : (isMine ? "#f59e0b" : "#15803d");
  ctx.lineWidth = 2;
  const trackLanesLines = [leftLimitX, -2, 2, rightLimitX];
  trackLanesLines.forEach((laneLine) => {
    ctx.beginPath();
    for (let relZ = 2; relZ < 150; relZ += 10) {
      const proj = project3D(laneLine, 0, cameraZ + relZ, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      if (relZ === 2) ctx.moveTo(proj.x, proj.y);
      else ctx.lineTo(proj.x, proj.y);
    }
    ctx.stroke();
  });

  // Horizontal grid guides
  ctx.strokeStyle = isMine ? "rgba(245, 158, 11, 0.25)" : "rgba(34, 197, 94, 0.4)";
  ctx.lineWidth = 1;
  const segmentLen = 12;
  for (let segZ = Math.floor(cameraZ / segmentLen) * segmentLen; segZ < cameraZ + 150; segZ += segmentLen) {
    const relZ = segZ - cameraZ;
    if (relZ <= 1) continue;
    const projL = project3D(leftLimitX, 0, segZ, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
    const projR = project3D(rightLimitX, 0, segZ, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
    if (projL.visible && projR.visible) {
      ctx.beginPath();
      ctx.moveTo(projL.x, projL.y);
      ctx.lineTo(projR.x, projR.y);
      ctx.stroke();
    }
  }

  // Draw Ticks
  localTicks.forEach((tick) => {
    if (tick.collected) return;
    const relZ = (tick.z || 0) - cameraZ;
    if (relZ < 1 || relZ > 160) return;

    const proj = project3D((tick.lane || 0) * 4, 0, tick.z || 0, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
    if (!proj.visible) return;

    const radius = Math.max(3, 8 * proj.scale * 0.15);
    drawEdibleItem(ctx, proj.x, proj.y, radius, currentLevel.id, wireframe, !!tick.isTick);
  });

  // Draw Obstacles
  localObstacles.forEach((obs) => {
    const relZ = obs.z - cameraZ;
    if (relZ < 1 || relZ > 160) return;

    const proj = project3D(obs.lane * 4, 0, obs.z, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
    if (!proj.visible) return;

    const ow = obs.width * 20 * proj.scale * 0.15;
    const oh = obs.height * 20 * proj.scale * 0.15;

    if (wireframe) {
      ctx.strokeStyle = "#4ade80";
      ctx.lineWidth = 1;
      ctx.strokeRect(proj.x - ow / 2, proj.y - oh, ow, oh);
      return;
    }

    if (obs.type === "fence") {
      ctx.fillStyle = "#7c2d12";
      ctx.fillRect(proj.x - ow / 2, proj.y - oh, ow, oh * 0.25);
      ctx.fillRect(proj.x - ow / 2.5, proj.y - oh, ow * 0.15, oh);
      ctx.fillRect(proj.x + ow / 4, proj.y - oh, ow * 0.15, oh);
      ctx.strokeStyle = "#b45309";
      ctx.strokeRect(proj.x - ow / 2, proj.y - oh, ow, oh * 0.25);
    } else if (obs.type === "rock") {
      ctx.fillStyle = "#4b5563";
      ctx.beginPath();
      ctx.moveTo(proj.x - ow / 2, proj.y);
      ctx.lineTo(proj.x - ow / 3, proj.y - oh);
      ctx.lineTo(proj.x + ow / 3, proj.y - oh * 0.9);
      ctx.lineTo(proj.x + ow / 2, proj.y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#9ca3af";
      ctx.stroke();
    } else if (obs.type === "stone_platform") {
      const preset = (obs as any).colorPreset || { fill: "#5a5a5a", stroke: "#3a3a3a" };
      ctx.fillStyle = preset.fill;
      ctx.strokeStyle = preset.stroke;
      ctx.lineWidth = 2 * proj.scale;
      
      // Draw a solid 3D-ish block for platform
      // Front face
      ctx.fillRect(proj.x - ow / 2, proj.y - oh, ow, oh);
      ctx.strokeRect(proj.x - ow / 2, proj.y - oh, ow, oh);
      
      // Top face perspective overlap
      ctx.fillStyle = preset.stroke; // darker/accentuated color for top surface depth
      ctx.beginPath();
      ctx.moveTo(proj.x - ow / 2, proj.y - oh);
      ctx.lineTo(proj.x - ow / 2 + 10 * proj.scale, proj.y - oh - 10 * proj.scale);
      ctx.lineTo(proj.x + ow / 2 + 10 * proj.scale, proj.y - oh - 10 * proj.scale);
      ctx.lineTo(proj.x + ow / 2, proj.y - oh);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Add elegant bricks/masonry grid pattern inside the platform
      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = 1;
      // horizontal brick lines
      const rowCount = 4;
      for (let r = 1; r < rowCount; r++) {
        const yLine = proj.y - oh + (oh / rowCount) * r;
        ctx.beginPath();
        ctx.moveTo(proj.x - ow / 2, yLine);
        ctx.lineTo(proj.x + ow / 2, yLine);
        ctx.stroke();
      }
    } else if (obs.type === "triangular_stone_fence") {
      // Stacked Triangular Slate Stone Fence (3 interlocking tiers, Red/Gold/Green trim + slate stone)
      const tierColors = ["#475569", "#64748b", "#94a3b8"];
      const accentColors = ["#DC2626", "#EAB308", "#16A34A"];
      const tierH = oh / 3;
      const blocksPerRow = 4;
      const blockW = ow / blocksPerRow;

      for (let tier = 0; tier < 3; tier++) {
        const tierBaseY = proj.y - tier * tierH;
        const tierTopY = tierBaseY - tierH;
        for (let b = 0; b < blocksPerRow; b++) {
          const bx = proj.x - ow / 2 + b * blockW;
          ctx.fillStyle = tier === 2 ? accentColors[b % 3] : tierColors[tier];
          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = Math.max(1, 1.5 * proj.scale * 0.15);

          // Upright slate triangle
          ctx.beginPath();
          ctx.moveTo(bx, tierBaseY);
          ctx.lineTo(bx + blockW * 0.5, tierTopY);
          ctx.lineTo(bx + blockW, tierBaseY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Interlocking inverted slate triangle
          if (b < blocksPerRow - 1) {
            ctx.fillStyle = tierColors[(tier + 1) % 3];
            ctx.beginPath();
            ctx.moveTo(bx + blockW * 0.5, tierTopY);
            ctx.lineTo(bx + blockW * 1.5, tierTopY);
            ctx.lineTo(bx + blockW, tierBaseY);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        }
      }
    } else {
      ctx.fillStyle = "#15803d";
      ctx.beginPath();
      ctx.arc(proj.x, proj.y - oh * 0.5, oh * 0.5, 0, Math.PI * 2);
      ctx.arc(proj.x - ow * 0.3, proj.y - oh * 0.4, oh * 0.4, 0, Math.PI * 2);
      ctx.arc(proj.x + ow * 0.3, proj.y - oh * 0.4, oh * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(proj.x, proj.y - oh * 0.6, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Draw Opponents
  localOpponents.forEach((opp) => {
    const relZ = opp.z - cameraZ;
    if (relZ < 1 || relZ > 160) return;

    const proj = project3D(opp.lane * 4, 0, opp.z, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
    if (!proj.visible) return;

    const ow = opp.width * 20 * proj.scale * 0.15;
    const oh = opp.height * 20 * proj.scale * 0.15;
    const moY = ((opp as any).mooseLocalY || 0) * (oh / 100);

    const isBull = opp.mooseType === "Bull";
    const isMaliciousWhite = opp.wildMooseCohort === "malicious_white" || Boolean(opp.wildWhiteVariantId);

    if (wireframe) {
      if (isMaliciousWhite) {
        MooseCharacterModel.WildWhite.drawPolygons(ctx, proj.x, proj.y + moY, ow, oh, isBull);
      } else {
        MooseCharacterModel.drawPolygons(ctx, proj.x, proj.y + moY, ow, oh);
      }
      return;
    }

    const colorOverride = opp.mooseName === "Rebecca" ? "#ffffff" : (opp.isWildMoose ? "#522510" : undefined);
    
    const isSmashed = opp.mooseState === "smashed";
    if (isSmashed) {
      ctx.save();
      ctx.translate(proj.x, proj.y + moY);
      ctx.scale(1, 0.15); // Squish flat!
      ctx.translate(-proj.x, -(proj.y + moY));
    }

    if (opp.mooseName === "Omarosa") {
      MooseCharacterModel.Omarosa.draw3D(ctx, proj.x, proj.y + moY, ow, oh);
    } else if (opp.mooseName === "Ethan") {
      MooseCharacterModel.Ethan.draw3D(ctx, proj.x, proj.y + moY, ow, oh);
    } else if (opp.mooseName === "Darrell") {
      MooseCharacterModel.Darrell.draw3D(ctx, proj.x, proj.y + moY, ow, oh);
    } else if (opp.mooseName === "Payton") {
      MooseCharacterModel.Payton.draw3D(ctx, proj.x, proj.y + moY, ow, oh);
    } else if (opp.mooseName === "Susanna-Belili") {
      MooseCharacterModel.Susanna.draw3D(ctx, proj.x, proj.y + moY, ow, oh);
    } else if (opp.mooseName === "Angelica") {
      MooseCharacterModel.Angelica.draw3D(ctx, proj.x, proj.y + moY, ow, oh, !!opp.isCleaning);
    } else if (isMaliciousWhite) {
      MooseCharacterModel.WildWhite.draw3D(ctx, proj.x, proj.y + moY, ow, oh, isBull, opp.wildWhiteVariantId);
    } else if (opp.isWildMoose || opp.mooseName === "Rebecca") {
      MooseCharacterModel.drawExtreme3D(ctx, proj.x, proj.y + moY, ow, oh, isBull, colorOverride);
    } else {
      MooseCharacterModel.draw3D(ctx, proj.x, proj.y + moY, ow, oh, isBull, colorOverride);
    }

    if (isSmashed) {
      ctx.restore();
    }

    const isFemale = opp.monkeyGender === "Female";
    const mY = ((opp as any).monkeyLocalY || 0) * (oh / 100);
    const mRot = (opp as any).monkeyRotation || 0;
    const mSway = ((opp as any).monkeySway || 0) * (ow / 100);
    const mArmSway = (opp as any).monkeyArmSway || 0;

    if (opp.monkeyBehavior === "tossed") {
      const tossTime = (opp as any).monkeyFlightTime || 0;
      const hoverX = (tossTime - 1.0) * ow * 1.5;
      MonkeyCharacterModel.draw3D(ctx, proj.x + hoverX, proj.y + mY, ow, oh, isFemale, opp.monkeyName, mRot, mSway, mArmSway);
    } else if (!opp.isCharging && !opp.isWildMoose) {
      MonkeyCharacterModel.draw3D(ctx, proj.x, proj.y + mY, ow, oh, isFemale, opp.monkeyName, mRot, mSway, mArmSway);
    }

    const textScale = Math.max(9, 11 * proj.scale * 0.15);
    const isWild = opp.isWildMoose || !opp.mooseName || opp.mooseName.trim() === "";
    const hasRider = !!(opp.monkeyName && opp.monkeyName.trim() !== "");
    const shouldDrawOpponentIndicator = Boolean(gameState?.showOpponentIndicators);

    if (proj.scale > 0.1 && shouldDrawOpponentIndicator) {
      ctx.save();
      ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
      ctx.fillRect(proj.x - ow * 0.75, proj.y - oh - 22, ow * 1.5, 14);
      ctx.strokeStyle = hasRider ? (isFemale ? "#f472b6" : "#60a5fa") : (isMaliciousWhite ? "#ef4444" : "#fbbf24");
      ctx.lineWidth = 1;
      ctx.strokeRect(proj.x - ow * 0.75, proj.y - oh - 22, ow * 1.5, 14);
      
      ctx.fillStyle = "#ffffff";
      ctx.font = `bold ${textScale}px monospace`;
      ctx.textAlign = "center";
      
      if (isWild || !hasRider) {
        ctx.fillText(
          isMaliciousWhite ? `Malicious Wild White ${opp.mooseType} Moose` : `Wild ${opp.mooseType} Moose`,
          proj.x,
          proj.y - oh - 11
        );
      } else {
        ctx.fillText(`${opp.monkeyName} on ${opp.mooseName}`, proj.x, proj.y - oh - 11);
      }
      ctx.restore();
    }

    if (opp.isCharging && shouldDrawOpponentIndicator) {
      ctx.fillStyle = "#ef4444";
      ctx.font = `bold ${Math.max(10, 14 * proj.scale * 0.15)}px sans-serif`;
      ctx.fillText("CHARGED!", proj.x - ow / 2, proj.y - oh - 5);
    }
  });

  // Draw Animals (Owls, Frogs, Feral Pigs)
  localAnimals.forEach((animal) => {
    const relZ = animal.z - cameraZ;
    if (relZ < 1 || relZ > 160) return;

    const proj = project3D(animal.lane * 4 + (animal.xOffset || 0), animal.heightOffset || 0, animal.z, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
    if (!proj.visible) return;

    const sc = proj.scale * 0.15;
    if (animal.species === "feral_pig") {
      // 3D Perspective Feral Pig
      const baseCol = animal.coatColor || "#5C3A21";
      const secCol = animal.secondaryColor || "#3E2715";
      const isSmashed = animal.state === "smashed";
      const isStunned = animal.state === "stunned";

      ctx.save();
      if (isSmashed) {
        // Flat squish effect mirroring smashed moose
        ctx.translate(proj.x, proj.y);
        ctx.scale(1.25, 0.22);
        ctx.translate(-proj.x, -proj.y);
      } else if (isStunned) {
        // Dazed wobble & slumped posture when stunned by a compact jack impact
        const dazeAngle = Math.sin(Date.now() * 0.016 + animal.id) * 0.12;
        ctx.translate(proj.x, proj.y);
        ctx.rotate(dazeAngle);
        ctx.scale(1.04, 0.86);
        ctx.translate(-proj.x, -proj.y);
      }

      const phase = animal.gaitPhase ?? 0;
      const strideAmp = (!isSmashed && !isStunned) ? Math.min(4.5, (animal.speed || 0) * 0.65) : 0;
      const legA = Math.sin(phase) * strideAmp * sc;
      const legB = Math.sin(phase + Math.PI) * strideAmp * sc;
      const bodyBounce = (!isSmashed && !isStunned) ? Math.abs(Math.sin(phase)) * (strideAmp * 0.45) * sc : 0;
      const rootDip = animal.state === "rooting" && !isSmashed && !isStunned ? (2.8 + Math.sin(Date.now() * 0.012 + animal.id) * 1.4) * sc : 0;
      const dirFlip = (animal.vx !== undefined && animal.vx > 0.35) ? -1 : 1;

      if (dirFlip === -1) {
        ctx.translate(proj.x, proj.y);
        ctx.scale(-1, 1);
        ctx.translate(-proj.x, -proj.y);
      }

      // 4 Animated Trotter Legs driven by actual kinetic gaitPhase
      ctx.fillStyle = "#1E1E1E"; // Hooves
      ctx.fillRect(proj.x - 12 * sc + legA, proj.y + 4 * sc - Math.max(0, legA * 0.3), 4 * sc, 8 * sc);
      ctx.fillRect(proj.x - 5 * sc + legB, proj.y + 5 * sc - Math.max(0, legB * 0.3), 4 * sc, 7 * sc);
      ctx.fillRect(proj.x + 4 * sc + legA, proj.y + 5 * sc - Math.max(0, legA * 0.3), 4 * sc, 7 * sc);
      ctx.fillRect(proj.x + 10 * sc + legB, proj.y + 4 * sc - Math.max(0, legB * 0.3), 4 * sc, 8 * sc);

      // Barrel Body
      ctx.fillStyle = baseCol;
      ctx.beginPath();
      ctx.ellipse(proj.x, proj.y - 2 * sc - bodyBounce, 18 * sc, 12 * sc, 0, 0, Math.PI * 2);
      ctx.fill();

      // Bristle ridge along back
      ctx.fillStyle = secCol;
      ctx.beginPath();
      ctx.moveTo(proj.x - 14 * sc, proj.y - 12 * sc - bodyBounce);
      ctx.lineTo(proj.x, proj.y - 15 * sc - bodyBounce);
      ctx.lineTo(proj.x + 12 * sc, proj.y - 12 * sc - bodyBounce);
      ctx.lineTo(proj.x + 12 * sc, proj.y - 8 * sc - bodyBounce);
      ctx.lineTo(proj.x - 14 * sc, proj.y - 8 * sc - bodyBounce);
      ctx.fill();

      // Head & Snout (Rooting downward or forward)
      ctx.fillStyle = secCol;
      ctx.beginPath();
      ctx.ellipse(proj.x - 14 * sc, proj.y + 1 * sc - bodyBounce * 0.6 + rootDip, 8 * sc, 7 * sc, 0, 0, Math.PI * 2);
      ctx.fill();

      // Snout disc
      ctx.fillStyle = "#D48888";
      ctx.beginPath();
      ctx.ellipse(proj.x - 20 * sc, proj.y + 3 * sc - bodyBounce * 0.6 + rootDip * 1.15, 4 * sc, 3 * sc, 0, 0, Math.PI * 2);
      ctx.fill();

      // Nostrils
      ctx.fillStyle = "#5A2828";
      ctx.beginPath();
      ctx.arc(proj.x - 21 * sc, proj.y + 3 * sc - bodyBounce * 0.6 + rootDip * 1.15, 1 * sc, 0, Math.PI * 2);
      ctx.arc(proj.x - 19 * sc, proj.y + 3 * sc - bodyBounce * 0.6 + rootDip * 1.15, 1 * sc, 0, Math.PI * 2);
      ctx.fill();

      // Sharp ivory tusks for boars
      if (animal.gender === "Boar") {
        ctx.fillStyle = "#FFFDF5";
        ctx.beginPath();
        ctx.moveTo(proj.x - 18 * sc, proj.y + 3 * sc - bodyBounce * 0.6 + rootDip);
        ctx.lineTo(proj.x - 22 * sc, proj.y - 2 * sc - bodyBounce * 0.6 + rootDip);
        ctx.lineTo(proj.x - 16 * sc, proj.y + 2 * sc - bodyBounce * 0.6 + rootDip);
        ctx.fill();
      }

      // Eye
      ctx.fillStyle = "#2B1B0E";
      ctx.beginPath();
      ctx.arc(proj.x - 14 * sc, proj.y - 2 * sc - bodyBounce * 0.6 + rootDip * 0.7, 2 * sc, 0, Math.PI * 2);
      ctx.fill();

      // Small curled tail
      ctx.strokeStyle = secCol;
      ctx.lineWidth = Math.max(1, 2 * sc);
      ctx.beginPath();
      ctx.arc(proj.x + 18 * sc, proj.y - 5 * sc, 4 * sc, Math.PI * 0.8, Math.PI * 2.2);
      ctx.stroke();

      ctx.restore();
    } else if (animal.species === "owl") {
      ctx.fillStyle = "#451a03";
      ctx.beginPath();
      ctx.ellipse(proj.x, proj.y, 10 * sc, 15 * sc, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(proj.x - 4 * sc, proj.y - 5 * sc, 3 * sc, 0, Math.PI * 2);
      ctx.arc(proj.x + 4 * sc, proj.y - 5 * sc, 3 * sc, 0, Math.PI * 2);
      ctx.fill();
    } else if (animal.species === "monkey") {
      const ow = 52 * sc;
      const oh = 64 * sc;
      const isFemale = animal.state === "roaming_female";
      const hopPhase = Math.abs(Math.sin(Date.now() * 0.004 + animal.id));
      const hopY = hopPhase * 5 * sc;
      const sway = Math.sin(Date.now() * 0.005 + animal.id) * 2.5 * sc;
      const armSway = Math.sin(Date.now() * 0.008 + animal.id) * 18;
      MonkeyCharacterModel.draw3D(
        ctx,
        proj.x,
        proj.y + oh * 0.56 - hopY,
        ow,
        oh,
        isFemale,
        undefined,
        0,
        sway,
        armSway
      );
    } else if (animal.species === "goat") {
      const showGoatTag = CanvasTextPurityPolicy.shouldRenderTextCategory("opponent_indicator_tag", {
        is3D: true,
        isChalkboard: false,
        isPiratedCart: false,
        showOpponentIndicators: Boolean(gameState?.showOpponentIndicators),
        viewMode: String(viewMode)
      });
      drawGoatCameo3D(ctx, proj.x, proj.y, proj.scale, animal, showGoatTag);
    } else {
      ctx.fillStyle = "#16a34a";
      ctx.beginPath();
      ctx.ellipse(proj.x, proj.y, 12 * sc, 8 * sc, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.arc(proj.x - 5 * sc, proj.y - 3 * sc, 2 * sc, 0, Math.PI * 2);
      ctx.arc(proj.x + 5 * sc, proj.y - 3 * sc, 2 * sc, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Draw Poof particles
  const particlePool = (gameState as any).particlePool;
  if (particlePool) {
    const now = Date.now();
    particlePool.getItems().forEach((p: any) => {
      if (p.spawnTime === 0 || now - p.spawnTime > 1000) return;
      const elapsed = now - p.spawnTime;
      const progress = elapsed / 1000; // 0 to 1
      const currentRadius = p.radius + progress * (p.maxRadius - p.radius);
      const alpha = 1.0 - progress;

      const proj = project3D(p.lane * 4, 1.0, p.z, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      if (proj.visible) {
        const scRadius = currentRadius * 20 * proj.scale * 0.15;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        
        // Draw expanding cartoon-style poof clouds!
        ctx.fillStyle = "rgba(240, 240, 240, 0.9)";
        ctx.strokeStyle = "rgba(200, 200, 200, 0.6)";
        ctx.lineWidth = 1.5;

        // Overlapping circles for fluffy puff cloud look
        const numPuffs = 6;
        for (let i = 0; i < numPuffs; i++) {
          const angle = (i / numPuffs) * Math.PI * 2;
          const px = proj.x + Math.cos(angle) * (scRadius * 0.4);
          const py = proj.y + Math.sin(angle) * (scRadius * 0.4);
          ctx.beginPath();
          ctx.arc(px, py, scRadius * 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
    });
  }

  // Draw Floating Score texts (Dynamic Arcade Scoring Popups)
  const floatingTextPool = (gameState as any).floatingTextPool;
  if (floatingTextPool && CanvasTextPurityPolicy.shouldRenderTextCategory("arcade_score_popup", {
    is3D: true,
    isChalkboard: false,
    isPiratedCart: false,
    showOpponentIndicators: Boolean(gameState?.showOpponentIndicators),
    viewMode: String(viewMode)
  })) {
    const now = Date.now();
    floatingTextPool.getItems().forEach((t: any) => {
      if (t.spawnTime === 0 || now - t.spawnTime > 2000) return;
      const elapsed = now - t.spawnTime;
      const progress = elapsed / 2000; // 0 to 1
      const curYOffset = t.yOffset + progress * 2.0; // Float upwards
      const alpha = 1.0 - progress;

      const proj = project3D(t.lane * 4, curYOffset, t.z, cameraX, cameraY, cameraZ, focalLength, width, height, horizonY);
      if (proj.visible) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "#fde047"; // bright yellow
        ctx.strokeStyle = "#000000"; // dark border
        ctx.lineWidth = 3;
        
        const fontSize = Math.max(12, 28 * proj.scale * 0.15);
        ctx.font = `bold ${fontSize}px monospace`;
        ctx.textAlign = "center";
        
        ctx.strokeText(t.text, proj.x, proj.y);
        ctx.fillText(t.text, proj.x, proj.y);
        ctx.restore();
      }
    });
  }

  // Opossum Player
  const playerMotion: PlayerMotionVisualState = {
    playerY,
    playerZ: gameState?.playerZ ?? 0,
    speed: gameState?.speed ?? 0,
    chatterPulse: gameState?.chatterPulse ?? 0,
    chatterText: gameState?.chatterText ?? "",
    showVisualSoundCues: Boolean(gameState?.visualSoundCues),
    wildlifeVocalPulse: gameState?.wildlifeVocalPulse ?? 0,
    wildlifeVocalLabel: gameState?.wildlifeVocalLabel ?? ""
  };
  if (viewMode === GameViewMode.RIDER) {
    const playerRelativeZ = 14;
    const scale = focalLength / playerRelativeZ;
    const px = width / 2;
    const py = height - 35 - playerY * scale * 0.4;
    renderOpossumRider(ctx, px, py, width, height, selectedOpossum, defaultRider, wireframe, playerMotion);
  } else if (viewMode === GameViewMode.POV) {
    const px = width / 2;
    const py = height - 46 - playerY * 9;
    renderOpossumPOV(ctx, px, py, selectedOpossum, playerMotion);
  }
  if (playerMotion.showVisualSoundCues && playerMotion.wildlifeVocalPulse && playerMotion.wildlifeVocalPulse > 0.02) {
    renderHardOfHearingWildlifeCue(ctx, width, playerMotion.wildlifeVocalPulse, playerMotion.wildlifeVocalLabel || "");
  }
}

export interface PlayerMotionVisualState {
  playerY?: number;
  playerZ?: number;
  speed?: number;
  chatterPulse?: number;
  chatterText?: string;
  showVisualSoundCues?: boolean;
  wildlifeVocalPulse?: number;
  wildlifeVocalLabel?: string;
}

/**
 * Renders the Level 0 World 2 Temple Courtyard 3D perspective.
 */
export function renderWorld2Courtyard3D(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  horizonY: number,
  floorHeight: number,
  foyerX: number,
  foyerY: number,
  foyerDirection: string,
  doorOpenProgress: number,
  wireframe: boolean,
  viewMode: GameViewMode,
  selectedOpossum: OpossumCharacter,
  defaultRider: RiderCharacter,
  motionState?: PlayerMotionVisualState
) {
  const jumpY = motionState?.playerY ?? 0;
  renderWorld2Courtyard3DCore(
    ctx,
    width,
    height,
    horizonY,
    floorHeight,
    foyerX,
    foyerY,
    foyerDirection,
    doorOpenProgress,
    wireframe,
    viewMode,
    selectedOpossum,
    defaultRider,
    (c, w, h, op, rid, wf, vm) => {
      if (vm === GameViewMode.RIDER) {
        renderOpossumRider(c, w / 2, h - 100 - jumpY * 14, w, h, op, rid, wf, motionState);
      } else {
        renderOpossumPOV(c, w / 2, h - 46 - jumpY * 9, op, motionState);
      }
    }
  );
}

export function renderFoyer3D(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  horizonY: number,
  floorHeight: number,
  foyerX: number,
  foyerY: number,
  doorOpenProgress: number,
  localTicks: TickItem[],
  wireframe: boolean,
  viewMode: GameViewMode,
  selectedOpossum: OpossumCharacter,
  defaultRider: RiderCharacter,
  foyerDirection: string = "North",
  motionState?: PlayerMotionVisualState
) {
  const centerX = width / 2;
  const isPiratedCart = isPiratedSwitchCartridge();

  if (isPiratedCart) {
    // Day time sky, not typical night time sky design
    ctx.fillStyle = "#7dd3fc"; // Bright daytime sky
    ctx.fillRect(0, 0, width, horizonY);

    // Warm daytime sun
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(width * 0.82, horizonY * 0.35, 26, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Draw indigo sky backdrop above horizon
    ctx.fillStyle = VISUAL_CONSTANTS.PALETTE.INDIGO_SKY;
    ctx.fillRect(0, 0, width, horizonY);

    // Draw yellow stars
    ctx.fillStyle = VISUAL_CONSTANTS.PALETTE.STAR_YELLOW;
    for (let i = 0; i < 24; i++) {
      const sx = (i * 79 + 42) % width;
      const sy = (i * 37 + 15) % (horizonY - 10);
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 2 === 0 ? 1 : 2), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Draw shadow tree silhouettes along horizon line
  ctx.fillStyle = VISUAL_CONSTANTS.PALETTE.FOREST_SHADOW;
  for (let i = 0; i < width; i += 75) {
    const tx = i;
    const ty = horizonY;
    ctx.beginPath();
    ctx.moveTo(tx - 25, ty);
    ctx.lineTo(tx, ty - 25);
    ctx.lineTo(tx + 25, ty);
    ctx.closePath();
    ctx.fill();
  }

  // Draw horizontal green horizon separating wall line
  ctx.strokeStyle = isPiratedCart ? "#94a3b8" : VISUAL_CONSTANTS.PALETTE.HORIZON_GREEN;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, horizonY);
  ctx.lineTo(width, horizonY);
  ctx.stroke();

  // Clear Foyer floor opaquely each frame to eliminate any previous-frame ghosting
  ctx.fillStyle = isPiratedCart ? "#808080" : VISUAL_CONSTANTS.PALETTE.INDIGO_SKY;
  ctx.fillRect(0, horizonY, width, floorHeight);

  // Perspective grid view of the Foyer floor
  ctx.strokeStyle = isPiratedCart ? "rgba(100, 116, 139, 0.45)" : "rgba(139, 92, 246, 0.45)";
  ctx.lineWidth = 1;
  const lineCount = 12;
  for (let i = 0; i <= lineCount; i++) {
    const ratio = Math.pow(i / lineCount, 2.5);
    const py = horizonY + ratio * floorHeight;
    
    // Draw opaque floor bands
    if (i < lineCount) {
      const nextRatio = Math.pow((i + 1) / lineCount, 2.5);
      const nextPy = horizonY + nextRatio * floorHeight;
      if (isPiratedCart) {
        // Checked purple flooring replaced with khaki and gray striped flooring
        ctx.fillStyle = (i % 2 === 0) ? "#C3B091" : "#808080";
      } else {
        ctx.fillStyle = (i % 2 === 0) ? "#f97316" : "#7c3aed";
      }
      ctx.fillRect(0, py, width, nextPy - py + 0.5);
    }

    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(width, py);
    ctx.stroke();
  }

  // Diagonal rays for perspective tile grids
  const rayCount = 16;
  for (let i = -rayCount / 2; i <= rayCount / 2; i++) {
    const targetX = centerX + i * (width / (rayCount / 4.5));
    ctx.strokeStyle = "rgba(249, 115, 22, 0.3)";
    ctx.beginPath();
    ctx.moveTo(centerX, horizonY);
    ctx.lineTo(targetX, height);
    ctx.stroke();
  }

  const project3D = (gx: number, gy: number, verticalOffset = 0) => {
    const dx = gx - foyerX;
    const dy = gy - foyerY;
    const relativeYRatio = (dy + 1000) / 2000;
    const depthScale = 0.5 + relativeYRatio * 0.5;
    const fx = centerX + dx * (0.35 * depthScale);
    const fy = horizonY + (1 - relativeYRatio) * floorHeight;
    return { x: fx, y: fy - verticalOffset * depthScale, scale: depthScale };
  };

  const foyerTextCtx = {
    is3D: true,
    isChalkboard: false,
    isPiratedCart,
    showOpponentIndicators: false,
    viewMode: String(viewMode)
  };

  if (foyerDirection === "North") {
    // 1. Porch Floordeck (Y = 2000 to Y = 2200)
    const pLT = project3D(0, 2200);
    const pRT = project3D(2000, 2200);
    const pRB = project3D(2000, 2000);
    const pLB = project3D(0, 2000);

    if (pLB.y > horizonY && pLT.y < height) {
      ctx.fillStyle = VISUAL_CONSTANTS.PALETTE.WOOD_DECK;
      ctx.beginPath();
      ctx.moveTo(pLB.x, pLB.y);
      ctx.lineTo(pRB.x, pRB.y);
      ctx.lineTo(pRT.x, pRT.y);
      ctx.lineTo(pLT.x, pLT.y);
      ctx.closePath();
      ctx.fill();

      // wood planks on porch
      ctx.strokeStyle = "rgba(251, 146, 60, 0.25)";
      ctx.lineWidth = 2;
      for (let pxVal = 0; pxVal <= 2000; pxVal += 100) {
        const ptB = project3D(pxVal, 2000);
        const ptT = project3D(pxVal, 2200);
        ctx.beginPath();
        ctx.moveTo(ptB.x, ptB.y);
        ctx.lineTo(ptT.x, ptT.y);
        ctx.stroke();
      }
    }

    // 2. North Wall segments at Y = 2000 (White walls for pirated cart)
    const wallH = 180;
    const wL_B_L = project3D(0, 2000);
    const wL_B_R = project3D(990, 2000);
    const wR_B_L = project3D(1010, 2000);
    const wR_B_R = project3D(2000, 2000);

    const wL_T_L = project3D(0, 2000, wallH);
    const wL_T_R = project3D(990, 2000, wallH);
    const wR_T_L = project3D(1010, 2000, wallH);
    const wR_T_R = project3D(2000, 2000, wallH);

    ctx.fillStyle = isPiratedCart ? "#FFFFFF" : VISUAL_CONSTANTS.PALETTE.FLOOR_SLATE;
    ctx.beginPath();
    ctx.moveTo(wL_B_L.x, wL_B_L.y);
    ctx.lineTo(wL_B_R.x, wL_B_R.y);
    ctx.lineTo(wL_T_R.x, wL_T_R.y);
    ctx.lineTo(wL_T_L.x, wL_T_L.y);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(wR_B_L.x, wR_B_L.y);
    ctx.lineTo(wR_B_R.x, wR_B_R.y);
    ctx.lineTo(wR_T_R.x, wR_T_R.y);
    ctx.lineTo(wR_T_L.x, wR_T_L.y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isPiratedCart ? "#cbd5e1" : VISUAL_CONSTANTS.PALETTE.WALL_STONE;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 3. Doors: Sliding brass doors replaced with swinging doors that are wooden via typical household for pirated cart
    const dHeight = 150;
    const dL_base = wL_B_R;
    const dR_base = wR_B_L;
    const doorwayW = dR_base.x - dL_base.x;
    const singleDoorW = doorwayW / 2;
    const doorOffset = singleDoorW * doorOpenProgress;

    // Left door
    const dL_L_X = dL_base.x - doorOffset;
    const dL_R_X = (dL_base.x + singleDoorW) - doorOffset;
    const dL_Y_B = dL_base.y;
    const dL_Y_T = dL_base.y - dHeight * dL_base.scale;

    ctx.fillStyle = isPiratedCart ? "#78350f" : VISUAL_CONSTANTS.PALETTE.BRASS_POLISHED;
    ctx.fillRect(dL_L_X, dL_Y_T, dL_R_X - dL_L_X, dL_Y_B - dL_Y_T);
    ctx.strokeStyle = isPiratedCart ? "#451a03" : VISUAL_CONSTANTS.PALETTE.BRASS_SHINY;
    ctx.lineWidth = Math.max(1, 2.5 * dL_base.scale);
    ctx.strokeRect(dL_L_X, dL_Y_T, dL_R_X - dL_L_X, dL_Y_B - dL_Y_T);

    // Left door wooden panel or glass window
    const glassMargin_L = (dL_R_X - dL_L_X) * 0.15;
    const glassW_L = (dL_R_X - dL_L_X) * 0.7;
    const glassH_L = (dL_Y_B - dL_Y_T) * 0.53;
    ctx.fillStyle = isPiratedCart ? "#92400e" : "rgba(186, 230, 253, 0.55)";
    ctx.fillRect(dL_L_X + glassMargin_L, dL_Y_T + glassMargin_L, glassW_L, glassH_L);
    ctx.strokeStyle = isPiratedCart ? "#78350f" : VISUAL_CONSTANTS.PALETTE.SKY_CYAN;
    ctx.strokeRect(dL_L_X + glassMargin_L, dL_Y_T + glassMargin_L, glassW_L, glassH_L);

    if (isPiratedCart) {
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(dL_R_X - 6, (dL_Y_B + dL_Y_T) / 2, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Right door
    const dR_L_X = (dL_base.x + singleDoorW) + doorOffset;
    const dR_R_X = dR_base.x + doorOffset;
    const dR_Y_B = dR_base.y;
    const dR_Y_T = dR_base.y - dHeight * dR_base.scale;

    ctx.fillStyle = isPiratedCart ? "#78350f" : "#d97706";
    ctx.fillRect(dR_L_X, dR_Y_T, dR_R_X - dR_L_X, dR_Y_B - dR_Y_T);
    ctx.strokeStyle = isPiratedCart ? "#451a03" : "#fbbf24";
    ctx.strokeRect(dR_L_X, dR_Y_T, dR_R_X - dR_L_X, dR_Y_B - dR_Y_T);

    // Right door panel
    const glassMargin_R = (dR_R_X - dR_L_X) * 0.15;
    const glassW_R = (dR_R_X - dR_L_X) * 0.7;
    const glassH_R = (dR_Y_B - dR_Y_T) * 0.53;
    ctx.fillStyle = isPiratedCart ? "#92400e" : "rgba(186, 230, 253, 0.55)";
    ctx.fillRect(dR_L_X + glassMargin_R, dR_Y_T + glassMargin_R, glassW_R, glassH_R);
    ctx.strokeStyle = isPiratedCart ? "#78350f" : "#38bdf8";
    ctx.strokeRect(dR_L_X + glassMargin_R, dR_Y_T + glassMargin_R, glassW_R, glassH_R);

    if (isPiratedCart) {
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(dR_L_X + 6, (dR_Y_B + dR_Y_T) / 2, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Direction-aware West / South / East Foyer Walls in Feet Perspective
    const wallDistFeet =
      foyerDirection === "West"
        ? Math.max(8, foyerX)
        : foyerDirection === "East"
        ? Math.max(8, 2000 - foyerX)
        : Math.max(8, foyerY);
    const pxPerFt = Math.max(1.8, 520 / (wallDistFeet + 28));
    const eyeHeightFt = 5.5;
    const projectWallFt = (lateralFt: number, zFt: number) => ({
      x: centerX + lateralFt * pxPerFt,
      y: horizonY + (eyeHeightFt - zFt) * pxPerFt
    });

    // Lateral spans relative to viewer along wall
    const wallSpanLeftFt =
      foyerDirection === "West"
        ? 0 - foyerY
        : foyerDirection === "East"
        ? 2000 - foyerY
        : 2000 - foyerX;
    const wallSpanRightFt =
      foyerDirection === "West"
        ? 2000 - foyerY
        : foyerDirection === "East"
        ? 0 - foyerY
        : 0 - foyerX;
    const latMin = Math.min(wallSpanLeftFt, wallSpanRightFt);
    const latMax = Math.max(wallSpanLeftFt, wallSpanRightFt);

    const wBL = projectWallFt(latMin, 0);
    const wBR = projectWallFt(latMax, 0);
    const wTL = projectWallFt(latMin, 30);
    const wTR = projectWallFt(latMax, 30);

    const wallXStart = Math.max(0, Math.min(wBL.x, wBR.x));
    const wallXEnd = Math.min(width, Math.max(wBL.x, wBR.x));
    const wallTopY = Math.max(0, wTL.y);
    const wallBottomY = Math.min(height, wBL.y);

    if (wallXEnd > wallXStart && wallBottomY > wallTopY) {
      if (isPiratedCart) {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(wallXStart, wallTopY, wallXEnd - wallXStart, wallBottomY - wallTopY);
      } else if (wallBottomY > horizonY) {
        ctx.fillStyle = VISUAL_CONSTANTS.PALETTE.FLOOR_SLATE;
        ctx.fillRect(wallXStart, horizonY, wallXEnd - wallXStart, wallBottomY - horizonY);
      }
      ctx.strokeStyle = isPiratedCart ? "#cbd5e1" : VISUAL_CONSTANTS.PALETTE.WALL_STONE;
      ctx.lineWidth = 2;
      ctx.strokeRect(wallXStart, wallTopY, wallXEnd - wallXStart, wallBottomY - wallTopY);
    }

    if (foyerDirection === "West") {
      // Grand Red Frame Doorway at Y = 990..1010 ft (20 ft x 20 ft) opening into Grand Tea Room
      const dLeft = projectWallFt(990 - foyerY, 20);
      const dRight = projectWallFt(1010 - foyerY, 0);
      const doorX = dLeft.x;
      const doorY = dLeft.y;
      const doorW = Math.max(10, dRight.x - dLeft.x);
      const doorH = Math.max(12, dRight.y - dLeft.y);

      if (doorX + doorW >= 0 && doorX <= width) {
        // Red Frame Doorway
        const framePad = Math.max(3, pxPerFt * 0.75);
        ctx.fillStyle = wireframe ? "rgba(0,0,0,0)" : "#b91c1c";
        ctx.fillRect(doorX - framePad, doorY - framePad, doorW + framePad * 2, doorH + framePad);
        ctx.strokeStyle = wireframe ? "#4ade80" : "#ef4444";
        ctx.lineWidth = 2;
        ctx.strokeRect(doorX - framePad, doorY - framePad, doorW + framePad * 2, doorH + framePad);

        // Double Silver Sliding Doors
        const halfW = doorW * 0.5;
        ctx.fillStyle = wireframe ? "rgba(0,0,0,0)" : "#cbd5e1";
        ctx.fillRect(doorX, doorY, halfW - 1, doorH);
        ctx.fillRect(doorX + halfW + 1, doorY, halfW - 1, doorH);
        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(doorX, doorY, halfW - 1, doorH);
        ctx.strokeRect(doorX + halfW + 1, doorY, halfW - 1, doorH);

        // Decorative 3.5" Gold Circles, Silver Diamonds & Five-Pointed Emerald Stars on Red Frame
        if (!wireframe && doorW >= 24) {
          const rDot = Math.max(1.8, pxPerFt * 0.16);
          ctx.fillStyle = "#facc15";
          ctx.beginPath();
          ctx.arc(doorX - framePad * 0.5, doorY + doorH * 0.25, rDot, 0, Math.PI * 2);
          ctx.arc(doorX + doorW + framePad * 0.5, doorY + doorH * 0.25, rDot, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#10b981";
          ctx.beginPath();
          ctx.arc(doorX + doorW * 0.5, doorY - framePad * 0.45, rDot * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Crafted 48" x 48" (4 ft x 4 ft) Grand Tea Room Wall Sign at Y = 984..988 ft, Elevation = 12..16 ft
      const sTopLeft = projectWallFt(
        GRAND_TEA_ROOM_SIGN_SPEC.startFromSouthFeet - foyerY,
        GRAND_TEA_ROOM_SIGN_SPEC.elevationTopFeet
      );
      const sBottomRight = projectWallFt(
        GRAND_TEA_ROOM_SIGN_SPEC.endFromSouthFeet - foyerY,
        GRAND_TEA_ROOM_SIGN_SPEC.elevationBottomFeet
      );
      const signW = Math.max(4, sBottomRight.x - sTopLeft.x);
      const signH = Math.max(4, sBottomRight.y - sTopLeft.y);
      if (sTopLeft.x + signW >= 0 && sTopLeft.x <= width) {
        const allowSignText = CanvasTextPurityPolicy.shouldRenderTextCategory("physical_world_sign", foyerTextCtx);
        drawGrandTeaRoomSign(ctx, sTopLeft.x, sTopLeft.y, signW, signH, wireframe, allowSignText);
      }
    }
  }

  // Small figures of opossums on the west of the door via a porch at 5 feet away from these doors
  if (CanvasTextPurityPolicy.shouldRenderTextCategory("pirated_cart_notice", foyerTextCtx)) {
    const porchFigPoint = project3D(930, 2060); // 5 feet (60 units) west of door on porch
    if (porchFigPoint.y > horizonY && porchFigPoint.y < height) {
      // Draw 3 small opossum figurines
      for (let fi = -1; fi <= 1; fi++) {
        const figX = porchFigPoint.x + fi * 9;
        const figY = porchFigPoint.y;
        ctx.fillStyle = "#9ca3af"; // Gray figurine body
        ctx.beginPath();
        ctx.ellipse(figX, figY - 5, 5, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
        // Tiny ears & snout
        ctx.fillStyle = "#f472b6";
        ctx.beginPath();
        ctx.arc(figX + 4, figY - 5, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#f59e0b";
      ctx.font = "8px monospace";
      ctx.fillText("[Opossum Figurine Set (5ft West)]", porchFigPoint.x - 45, porchFigPoint.y - 12);
    }
  }

  // Canvas visual HUD for pirated switch cartridge (Dedicated HUD is not included, only visual HUD via canvas)
  if (CanvasTextPurityPolicy.shouldRenderTextCategory("pirated_cart_notice", foyerTextCtx)) {
    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
    ctx.fillRect(10, 10, width - 20, 28);
    ctx.strokeStyle = "#eab308";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, width - 20, 28);

    ctx.fillStyle = "#fde047";
    ctx.font = "bold 11px monospace";
    ctx.fillText("CANVAS VISUAL HUD | POV WALK-ONLY | MOUNT: DONKEY (BABYLONIAN) | NINTENDO SWITCH CART", 18, 28);
    ctx.restore();
  }

  // Foyer ticks (compass-aligned to foyerDirection: North, East, South, West)
  localTicks.forEach((tick: TickItem) => {
    if (tick.collected) return;
    const gx = tick.x || 0;
    const gy = tick.y || 0;
    let camRight = gx - foyerX;
    let camForward = gy - foyerY;
    if (foyerDirection === "East") {
      camRight = foyerY - gy;
      camForward = gx - foyerX;
    } else if (foyerDirection === "West") {
      camRight = gy - foyerY;
      camForward = foyerX - gx;
    } else if (foyerDirection === "South") {
      camRight = foyerX - gx;
      camForward = foyerY - gy;
    }
    if (camForward <= -900) return;

    const relativeYRatio = Math.max(-0.2, Math.min(1.2, (camForward + 1000) / 2000));
    const depthScale = 0.5 + relativeYRatio * 0.5;
    const fx = centerX + camRight * (0.35 * depthScale);
    const fy = horizonY + (1 - relativeYRatio) * floorHeight;

    if (fy > horizonY && fy < height && fx > 0 && fx < width) {
      const radius = Math.max(3, 8 * (1 - relativeYRatio));
      drawEdibleItem(ctx, fx, fy, radius, 0, wireframe, !!tick.isTick);
    }
  });

  // Opossum Player (synced with jump height, biomechanical stride phase, and chatter pulse)
  const foyerJumpY = motionState?.playerY ?? 0;
  if (viewMode === GameViewMode.RIDER) {
    const px = width / 2;
    const py = height - 100 - foyerJumpY * 14;
    renderOpossumRider(ctx, px, py, width, height, selectedOpossum, defaultRider, wireframe, motionState);
  } else if (viewMode === GameViewMode.POV) {
    const px = width / 2;
    const py = height - 46 - foyerJumpY * 9;
    renderOpossumPOV(ctx, px, py, selectedOpossum, motionState);
  }
}

/**
 * Computes deterministic biomechanical trot displacement strictly phase-locked
 * to the opossum's acoustic stride interval (3.4m Jill / 2.8m Jack).
 */
function computeSyncedTrotOffset(selectedOpossum: OpossumCharacter, motionState?: PlayerMotionVisualState): { dx: number; dy: number } {
  const speed = Math.abs(motionState?.speed ?? 0);
  const jumpY = motionState?.playerY ?? 0;
  if (speed <= 0.1 || jumpY > 0.05) return { dx: 0, dy: 0 };
  const playerZ = motionState?.playerZ ?? 0;
  const g = String(selectedOpossum?.gender || "").toLowerCase();
  const isJack = g === "male" || g === "jack" || selectedOpossum?.aiData?.sex === "Jack";
  const strideMeters = isJack ? 2.8 : 3.4;
  const phase = (playerZ / strideMeters) * Math.PI;
  const amp = Math.min(1.0, speed / 8.0);
  return {
    dx: Math.sin(phase) * 2.1 * amp,
    dy: -Math.abs(Math.sin(phase)) * 3.8 * amp
  };
}

/**
 * Hard-of-Hearing Accessibility Visual Sound Cue for Opossum Chatter & Grunts.
 * Strictly opt-in (only rendered when player enables Visual Sound Cues) so default gameplay
 * stays free of visual noise and relies on procedural audio.
 */
function renderChatterPulseIndicator(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pulse: number,
  label?: string
) {
  if (pulse <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = Math.min(0.92, pulse);
  ctx.strokeStyle = "#86efac";
  ctx.lineWidth = 1.8;
  const radius = 12 + (1 - pulse) * 18;
  ctx.beginPath();
  ctx.arc(x, y, radius, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, radius + 6, Math.PI * 1.2, Math.PI * 1.8);
  ctx.stroke();

  const caption = (label || "♪ Opossum Chatter ♪").trim();
  ctx.font = "bold 12px monospace";
  const textW = ctx.measureText(caption).width;
  const boxW = textW + 16;
  const boxH = 22;
  const boxX = x - boxW / 2;
  const boxY = y - radius - 28;
  ctx.fillStyle = "rgba(2, 6, 23, 0.82)";
  ctx.strokeStyle = "#4ade80";
  ctx.lineWidth = 1.2;
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeRect(boxX, boxY, boxW, boxH);
  ctx.fillStyle = "#dcfce7";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(caption, x, boxY + boxH / 2);
  ctx.restore();
}

/**
 * Hard-of-Hearing Accessibility Visual Sound Cue for Wildlife & Other Character Vocalizations
 * (Moose snorts/grunts, Monkey calls, Feral Pig vocals). Opt-in only.
 */
function renderHardOfHearingWildlifeCue(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  pulse: number,
  label: string
) {
  if (pulse <= 0.02 || !label.trim()) return;
  ctx.save();
  ctx.globalAlpha = Math.min(0.95, pulse);
  ctx.font = "bold 12px monospace";
  const textW = ctx.measureText(label).width;
  const boxW = Math.min(canvasWidth - 32, textW + 24);
  const boxH = 26;
  const boxX = (canvasWidth - boxW) / 2;
  const boxY = 16;
  ctx.fillStyle = "rgba(24, 24, 27, 0.88)";
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 1.5;
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeRect(boxX, boxY, boxW, boxH);
  ctx.fillStyle = "#fef08a";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, canvasWidth / 2, boxY + boxH / 2);
  ctx.restore();
}

/**
 * Renders the Opossum and Rider in 3rd person RIDER view.
 */
export function renderOpossumRider(
  ctx: CanvasRenderingContext2D,
  pxInput: number,
  pyInput: number,
  width: number,
  height: number,
  selectedOpossum: OpossumCharacter,
  defaultRider: RiderCharacter,
  wireframe: boolean,
  motionState?: PlayerMotionVisualState
) {
  const trot = computeSyncedTrotOffset(selectedOpossum, motionState);
  const px = pxInput + trot.dx;
  const py = pyInput + trot.dy;

  if (wireframe) {
    drawCraftedOpossumPolygons(ctx, px, py, selectedOpossum);
  } else {
    drawCraftedOpossum3D(ctx, px, py, width, height, selectedOpossum);
  }

  const mountLayout = resolveRiderMountLayout(selectedOpossum);
  const riderY = py + mountLayout.riderYOffset;
  const legSpreadX = mountLayout.legSpreadX;

  // Rider Rendering (All 8 Crafted Riders: Fairy-Rider, Mary, Edward, George Blake, Angela Blake, Sean White, Shannon White, Femmy)
  const riderId = (defaultRider.id || "").toLowerCase();
  const isGeorge = riderId === "george";
  const isAngela = riderId === "angela";
  const isMary = riderId === "mary";
  const isEdward = riderId === "edward";
  const isSean = riderId === "sean_white";
  const isShannon = riderId === "shannon_white";
  const isFemmy = riderId === "femmy";

  // Outfit body
  if (isGeorge) {
    // Gold onesie with yellow hexagonal beehive pattern
    ctx.fillStyle = "#E5A93C"; // Rich Gold base
    ctx.beginPath();
    ctx.ellipse(px, riderY - 10, 9, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Upper torso
    ctx.fillStyle = "#D4982B";
    ctx.fillRect(px - 7, riderY - 30, 14, 14);

    // Fine hexagon pattern simulation
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    for (let hx = px - 6; hx <= px + 6; hx += 3.5) {
      for (let hy = riderY - 29; hy <= riderY - 18; hy += 3.5) {
        ctx.strokeRect(hx - 1, hy - 1, 2.5, 2.5);
      }
    }

    // Honey-skin head
    ctx.fillStyle = defaultRider.skinColor || "#C68A4C";
    ctx.beginPath();
    ctx.arc(px, riderY - 38, 7, 0, Math.PI * 2);
    ctx.fill();

    // Black dreadlocks
    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.arc(px, riderY - 41, 7.5, Math.PI, Math.PI * 2);
    ctx.fill();

    // Red Rastafari Crown atop head
    ctx.fillStyle = "#DC2626"; // Vibrant Rastafari Red
    ctx.beginPath();
    ctx.moveTo(px - 5, riderY - 44);
    ctx.lineTo(px - 6, riderY - 49);
    ctx.lineTo(px - 2, riderY - 46);
    ctx.lineTo(px, riderY - 50);
    ctx.lineTo(px + 2, riderY - 46);
    ctx.lineTo(px + 6, riderY - 49);
    ctx.lineTo(px + 5, riderY - 44);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#B91C1C";
    ctx.lineWidth = 0.8;
    ctx.stroke();
  } else if (isAngela) {
    // Large white dress resembling Cinderella's gown with pink apron
    ctx.fillStyle = "#F8FAFC"; // Clean pristine white gown
    ctx.beginPath();
    ctx.ellipse(px, riderY - 14, 15, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Pink apron overlay
    ctx.fillStyle = "#F472B6"; // Modest pink apron
    ctx.beginPath();
    ctx.ellipse(px, riderY - 13, 8, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Upper torso (modest, dignified neckline)
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(px - 9, riderY - 44, 18, 17);

    // Peach skin head (6'8" tall stature)
    ctx.fillStyle = defaultRider.skinColor || "#F5C7A9";
    ctx.beginPath();
    ctx.arc(px, riderY - 52, 8, 0, Math.PI * 2);
    ctx.fill();

    // Long Red hair
    ctx.fillStyle = "#B91C1C";
    ctx.beginPath();
    ctx.arc(px, riderY - 55, 8.5, Math.PI * 0.85, Math.PI * 2.15);
    ctx.fill();
    // Hair flowing down shoulders
    ctx.fillRect(px - 10, riderY - 54, 3, 14);
    ctx.fillRect(px + 7, riderY - 54, 3, 14);

    // Gold tiara with diamond-shaped red shiny gem
    ctx.fillStyle = "#FBBF24"; // Gold tiara
    ctx.beginPath();
    ctx.moveTo(px - 6, riderY - 58);
    ctx.lineTo(px, riderY - 63);
    ctx.lineTo(px + 6, riderY - 58);
    ctx.lineTo(px + 5, riderY - 56);
    ctx.lineTo(px - 5, riderY - 56);
    ctx.closePath();
    ctx.fill();
    // Diamond-shaped red shiny gem
    ctx.fillStyle = "#EF4444";
    ctx.beginPath();
    ctx.moveTo(px, riderY - 62);
    ctx.lineTo(px + 2, riderY - 60);
    ctx.lineTo(px, riderY - 58);
    ctx.lineTo(px - 2, riderY - 60);
    ctx.closePath();
    ctx.fill();
  } else if (isMary) {
    // Mary: Pink onesie with flower patterns
    ctx.fillStyle = "#F472B6";
    ctx.beginPath();
    ctx.ellipse(px, riderY - 12, 10, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#EC4899";
    ctx.fillRect(px - 8, riderY - 35, 16, 15);

    ctx.fillStyle = defaultRider.skinColor || "#F5F5F5";
    ctx.beginPath();
    ctx.arc(px, riderY - 43, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // Long white hair
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(px, riderY - 47, 8, Math.PI, Math.PI * 2);
    ctx.fill();
  } else if (isEdward) {
    // Edward: Green onesie with yellow stripes & football helmet
    ctx.fillStyle = "#16A34A";
    ctx.beginPath();
    ctx.ellipse(px, riderY - 12, 10, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#EAB308";
    ctx.fillRect(px - 8, riderY - 28, 16, 4);

    ctx.fillStyle = defaultRider.skinColor || "#E6C199";
    ctx.beginPath();
    ctx.arc(px, riderY - 43, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // Helmet
    ctx.fillStyle = "#15803D";
    ctx.beginPath();
    ctx.arc(px, riderY - 46, 8.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (isSean) {
    // Sean White (3'3" compact rider): White and indigo horizontal-striped onesie, brown hair, yellow hat
    ctx.fillStyle = "#F8FAFC";
    ctx.beginPath();
    ctx.ellipse(px, riderY - 9, 8.5, 12.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(px - 6.5, riderY - 27, 13, 13);

    // Horizontal indigo stripes
    ctx.fillStyle = "#4338CA";
    for (let sy = riderY - 25; sy <= riderY - 4; sy += 4.5) {
      ctx.fillRect(px - 6.5, sy, 13, 2);
    }

    // Rich Black skin head
    ctx.fillStyle = defaultRider.skinColor || "#4B2E1E";
    ctx.beginPath();
    ctx.arc(px, riderY - 34, 6.5, 0, Math.PI * 2);
    ctx.fill();

    // Brown hair
    ctx.fillStyle = "#5C3A21";
    ctx.beginPath();
    ctx.arc(px, riderY - 36.5, 6.8, Math.PI, Math.PI * 2);
    ctx.fill();

    // Yellow hat
    ctx.fillStyle = "#FACC15";
    ctx.beginPath();
    ctx.ellipse(px, riderY - 39.5, 8.5, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, riderY - 40, 5.5, Math.PI, Math.PI * 2);
    ctx.fill();
  } else if (isShannon) {
    // Shannon White (5'11.5"): Large Cinderella-style blue gown with white apron, blond hair, silver moon tiara with white-gold gem, diamond necklace
    ctx.fillStyle = "#3B82F6";
    ctx.beginPath();
    ctx.ellipse(px, riderY - 13, 14.5, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#93C5FD";
    ctx.lineWidth = 1;
    ctx.stroke();

    // White apron overlay
    ctx.fillStyle = "#F8FAFC";
    ctx.beginPath();
    ctx.ellipse(px, riderY - 12, 7.5, 10.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Upper bodice
    ctx.fillStyle = "#2563EB";
    ctx.fillRect(px - 8.5, riderY - 40, 17, 16);

    // Diamond necklace with circular silver charm
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(px, riderY - 39, 5.5, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = "#F1F5F9";
    ctx.beginPath();
    ctx.arc(px, riderY - 33.5, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Light-brown warm skin head
    ctx.fillStyle = defaultRider.skinColor || "#D2A679";
    ctx.beginPath();
    ctx.arc(px, riderY - 48, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // Blond hair
    ctx.fillStyle = "#FDE047";
    ctx.beginPath();
    ctx.arc(px, riderY - 51, 8.2, Math.PI * 0.85, Math.PI * 2.15);
    ctx.fill();
    ctx.fillRect(px - 9.5, riderY - 50, 2.8, 13);
    ctx.fillRect(px + 6.7, riderY - 50, 2.8, 13);

    // Silver moon tiara with white-gold gem
    ctx.fillStyle = "#CBD5E1";
    ctx.beginPath();
    ctx.moveTo(px - 5.5, riderY - 54);
    ctx.lineTo(px, riderY - 59);
    ctx.lineTo(px + 5.5, riderY - 54);
    ctx.lineTo(px + 4.5, riderY - 52);
    ctx.lineTo(px - 4.5, riderY - 52);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#FEF3C7";
    ctx.beginPath();
    ctx.arc(px, riderY - 56, 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (isFemmy) {
    // Femmy (3'11" compact rider): Beige onesie with black horizontal stripes & rainbow circles, red hair
    ctx.fillStyle = "#E7D5B7";
    ctx.beginPath();
    ctx.ellipse(px, riderY - 10, 9, 13.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#E7D5B7";
    ctx.fillRect(px - 7, riderY - 29, 14, 14);

    // Black horizontal stripes
    ctx.fillStyle = "#18181B";
    for (let sy = riderY - 27; sy <= riderY - 5; sy += 5) {
      ctx.fillRect(px - 7, sy, 14, 1.8);
    }

    // Rainbow circles accent
    const rainbowCols = ["#EF4444", "#F59E0B", "#22C55E", "#3B82F6", "#A855F7"];
    rainbowCols.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(px - 4 + i * 2, riderY - 18 + (i % 2) * 4, 1.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Black skin tone head
    ctx.fillStyle = defaultRider.skinColor || "#4A2C1D";
    ctx.beginPath();
    ctx.arc(px, riderY - 36.5, 6.8, 0, Math.PI * 2);
    ctx.fill();

    // Red hair
    ctx.fillStyle = "#DC2626";
    ctx.beginPath();
    ctx.arc(px, riderY - 39.5, 7.4, Math.PI * 0.85, Math.PI * 2.15);
    ctx.fill();
    ctx.fillRect(px - 8, riderY - 39, 2.5, 9);
    ctx.fillRect(px + 5.5, riderY - 39, 2.5, 9);
  } else {
    // Default / Fairy-Rider: Blue onesie
    ctx.fillStyle = "#2563eb";
    ctx.beginPath();
    ctx.ellipse(px, riderY - 12, 10, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(px - 8, riderY - 35, 16, 15);

    ctx.fillStyle = defaultRider.skinColor || "#8B5A2B";
    ctx.beginPath();
    ctx.arc(px, riderY - 43, 7.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.arc(px, riderY - 47, 8, Math.PI, Math.PI * 2);
    ctx.fill();
  }

  // Molded/fused legs of the rider merging into the opossum's fur base
  const { furColor, bootColor: defaultBootColor } = resolveRiderLegColors(selectedOpossum);
  const bootColor = isSean ? "#F97316" : isShannon ? "#F8FAFC" : isFemmy ? "#FACC15" : defaultBootColor;
  ctx.fillStyle = furColor;
  // Left leg
  ctx.beginPath();
  ctx.ellipse(px - legSpreadX, riderY + 4, 6.8, 11, Math.PI / 10, 0, Math.PI * 2);
  ctx.fill();
  // Left foot boot blended smoothly into the fur base
  ctx.fillStyle = bootColor;
  ctx.beginPath();
  ctx.ellipse(px - (legSpreadX + 2.5), riderY + 14, 5.8, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Right leg
  ctx.fillStyle = furColor;
  ctx.beginPath();
  ctx.ellipse(px + legSpreadX, riderY + 4, 6.8, 11, -Math.PI / 10, 0, Math.PI * 2);
  ctx.fill();
  // Right foot boot blended smoothly into the fur base
  ctx.fillStyle = bootColor;
  ctx.beginPath();
  ctx.ellipse(px + (legSpreadX + 2.5), riderY + 14, 5.8, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  if (!wireframe) {
    drawCraftedOpossumForeground3D(ctx, px, py, selectedOpossum);
  }

  if (motionState?.showVisualSoundCues && motionState?.chatterPulse && motionState.chatterPulse > 0.02) {
    renderChatterPulseIndicator(ctx, px, py - 24, motionState.chatterPulse, motionState.chatterText);
  }
}

/**
 * Renders the Opossum head/nose and Rider legs in POV view.
 */
export function renderOpossumPOV(
  ctx: CanvasRenderingContext2D,
  pxInput: number,
  pyInput: number,
  selectedOpossum: OpossumCharacter,
  motionState?: PlayerMotionVisualState
) {
  const trot = computeSyncedTrotOffset(selectedOpossum, motionState);
  const px = pxInput + trot.dx * 0.85;
  const py = pyInput + trot.dy * 0.85;
  renderCraftedOpossumPOV(ctx, px, py, selectedOpossum);
  if (motionState?.showVisualSoundCues && motionState?.chatterPulse && motionState.chatterPulse > 0.02) {
    renderChatterPulseIndicator(ctx, px, py - 34, motionState.chatterPulse, motionState.chatterText);
  }
}

/**
 * Graphical Rendering module for Opossum Ride Adventure.
 * Handles the visual presentation of the game world.
 */
export const GraphicalRenderer = {};
