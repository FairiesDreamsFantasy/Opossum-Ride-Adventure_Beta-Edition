/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CloudNPCConfig } from "./Types";

export class CloudNPCRenderer {
  public static renderNPCMesh(npc: CloudNPCConfig, ctx: CanvasRenderingContext2D, screenX: number, screenY: number): void {
    ctx.save();
    ctx.translate(screenX, screenY);
    ctx.scale(npc.scale, npc.scale);

    // Draw procedural scientific NPC silhouette based on species
    ctx.fillStyle = npc.colorHex || "#475569";
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 2;

    if (npc.species === "Moose") {
      ctx.beginPath();
      ctx.ellipse(0, -10, 28, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Antlers
      ctx.beginPath();
      ctx.moveTo(-15, -28);
      ctx.lineTo(-35, -45);
      ctx.moveTo(15, -28);
      ctx.lineTo(35, -45);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 4;
      ctx.stroke();
    } else if (npc.species === "Monkey") {
      ctx.beginPath();
      ctx.arc(0, -14, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Tail arc
      ctx.beginPath();
      ctx.arc(14, 0, 18, 0, Math.PI * 1.5, true);
      ctx.strokeStyle = npc.colorHex;
      ctx.lineWidth = 3;
      ctx.stroke();
    } else {
      // Default Opossum / Feral creature
      ctx.beginPath();
      ctx.roundRect(-22, -14, 44, 28, 12);
      ctx.fill();
      ctx.stroke();
    }

    // Name badge & role
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${npc.name} (${npc.role})`, 0, 32);

    ctx.restore();
  }
}
