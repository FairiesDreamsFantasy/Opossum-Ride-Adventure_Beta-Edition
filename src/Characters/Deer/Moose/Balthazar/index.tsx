/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Deer/Moose/Balthazar
 * Consolidated losslessly from 12 source files.
 */


import React from "react";

// ============================================================================
// Module: Animations/2-D/index.tsx
// ============================================================================

export const drawBalthazar2D = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  ctx.save();
  ctx.fillStyle = "gold";
  ctx.beginPath();
  ctx.arc(x, y, 35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

// ============================================================================
// Module: Animations/3-D/index.tsx
// ============================================================================

export const drawBalthazar3D = () => {
  return { model: "balthazar_gold_moose.glb", scale: [7.0, 7.0, 7.0] };
};

// ============================================================================
// Module: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================

export const BalthazarPatternPalette = {
  coatPattern: "Solid shimmering gold",
  muzzlePattern: "White patch covering front 20% of snout"
};

// ============================================================================
// Module: Animations/Color_Palette/Texture_Palette/index.tsx
// ============================================================================

export const BalthazarTexturePalette = {
  furTexture: "Glinting metallic gold fur",
  hoofTexture: "Polished ivory",
  antlerTexture: "Glowing red gold"
};

// ============================================================================
// Module: Animations/Geometry/index.tsx
// ============================================================================

export const BalthazarGeometry = {
  boundingBox: { width: 4.5, height: 7.0, depth: 8.0 },
  antlerGeometry: "Complex red-gold jagged branching spikes"
};

// ============================================================================
// Module: Animations/Movements/index.tsx
// ============================================================================

export const BALTHAZAR_CAPABILITIES = {
  movement: [
    "walk",
    "trot",
    "canter",
    "gallop",
    "sprint",
    "charge_villainous"
  ],
  combat: [
    "explosive_bomb_toss",
    "red_gold_antler_ram",
    "heavy_hoof_stomp"
  ],
  criminalHistory: [
    "blowing_up_community_gardens",
    "bombing_arcades_and_public_libraries",
    "bombing_schools_shopping_malls_and_hospitals",
    "bank_robbery",
    "shoplifting_at_roxannes_workplace",
    "computer_game_movie_book_piracy",
    "illegal_weapons_smuggling",
    "prison_dynamite_escape"
  ]
};

export const BalthazarMovements = {
  calculatePhysics: (isSprinting: boolean, timer: number) => {
    let speed = isSprinting ? 2.5 : 1.2;
    const stride = Math.sin(timer * 6.0) * speed * 3.0;
    return { stride, speed };
  }
};

// ============================================================================
// Module: Animations/Pixelations/index.tsx
// ============================================================================

export const drawBalthazarPixelations = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  ctx.fillStyle = "#FFD700"; // Gold
  ctx.fillRect(x, y, 40, 70);
  ctx.fillStyle = "#FFFFFF"; // White 20% muzzle
  ctx.fillRect(x + 30, y + 10, 10, 8);
};

// ============================================================================
// Module: Animations/Polygons/index.tsx
// ============================================================================

export const drawBalthazarPolygons = () => {
  return { vertices: 48, faceColor: "gold", antlerColor: "red_gold" };
};

// ============================================================================
// Module: Description/Dimensions/index.tsx
// ============================================================================

export interface BalthazarDimensions {
  shoulderHeightFeet: number;
  shoulderHeightInches: number;
  snoutLengthRelative: number;
  whiteMuzzlePercentage: number;
  antlerSpreadFeet: number;
  hoofThicknessFactor: number;
}

export const BALTHAZAR_DIMENSIONS: BalthazarDimensions = {
  shoulderHeightFeet: 7.0,
  shoulderHeightInches: 84.0,
  snoutLengthRelative: 1.0,
  whiteMuzzlePercentage: 20, // White on 20% of snout from tip of his muzzle
  antlerSpreadFeet: 6.5,
  hoofThicknessFactor: 1.15
};

// ============================================================================
// Module: Sound/Synthesizer/index.tsx
// ============================================================================

export const balthazarSoundSynthesizer = {
  playVillainRoar: () => {
    return { frequency: 110, waveform: "sawtooth", gain: 0.8 };
  }
};

// ============================================================================
// Module: General/index.tsx
// ============================================================================

export const BalthazarMooseGeneral = {
  version: "1.0.0",
  id: "balthazar_moose_villain",
  name: "Balthazar",
  species: "Alces alces (Gold Bull Moose)",
  gender: "Male (Bull)",
  role: "Villain Mount Ridden by Malicious Monkeys",
  dimensions: BALTHAZAR_DIMENSIONS,
  capabilities: BALTHAZAR_CAPABILITIES,
  movements: BalthazarMovements,
  sound: balthazarSoundSynthesizer,
  colorPalette: {
    bodyColor: "Gold",
    hoofColor: "Ivory",
    antlerColor: "Red Gold",
    muzzleColor: "White (covering 20% of snout from tip)"
  },
  eyes: {
    color: "Indigo"
  },
  traits: {
    religion: "Christianity (Strict / Legalistic / Christian Terrorist)",
    babylonian: true,
    malicious: true,
    materialistic: true,
    vanityByDesign: true
  },
  archEnemies: [
    "Saffron Rose",
    "Agape Rose",
    "Arden-Rose Kone-Reynolds",
    "Kady Rose",
    "Roxanne Kone-Reynolds"
  ],
  criminalRecord: {
    early2020s: "Blew up a community garden in the city.",
    notoriousBombings: [
      "Arcades",
      "Public libraries",
      "Schools",
      "Shopping malls",
      "Hospitals"
    ],
    familyBackground: "Infected by a life of crime including welfare fraud, tax evasion, money laundering, and illegal weapons possession.",
    upbringing: "Had a hard life as a little calf; raised in incorrect/corrupt foster family.",
    criminalActivities: [
      "Refused employment",
      "Bank robberies teamed with other malicious moose",
      "Shoplifting at Roxanne Kone-Reynolds's workplace",
      "Computer game, movie, and book piracy",
      "School expulsion for illegal gun possession and smuggling",
      "Prison escape via dynamite explosion"
    ],
    fugitiveStatus: "Currently on the run."
  },
  likes: [
    "Ostentatious gold displays",
    "Material wealth",
    "Hypocritical legalism",
    "Pirated media",
    "Explosives"
  ],
  dislikes: [
    "Community gardens",
    "Public education",
    "Honest employment",
    "Saffron, Agape, Arden-Rose, Kady, and Roxanne"
  ],
  trivia: {
    summary: "Balthazar is a golden, 7-foot-tall villainous moose ridden by malicious monkeys. A notorious Christian terrorist and fugitive on the run, he blends extreme materialism, vanity, and bomb-making with corrupted legalism."
  }
};

// ============================================================================
// Module: index.tsx
// ============================================================================

export const BalthazarCharacterDescription = {
  general: BalthazarMooseGeneral,
  dimensions: BALTHAZAR_DIMENSIONS,
  biography: `Balthazar is Saffron, Agape, Arden-Rose, Kady Rose, and Roxanne Kone-Reynolds's arch enemy who is greedy. During the early 2020s, Balthazar blew up a community garden in a city. He is a known Christian terrorist notorious for bombing arcades, public libraries, schools, shopping malls, and a hospital. He lived with parents infected in a life of crime (welfare fraud, tax evasion, money laundering, illegal weapons) and had a hard life as a calf. He refused employment, robbed banks with other malicious moose, shoplifted at Roxanne's workplace, and pirated games, movies, and books. Expelled from school for illegal gun possession and smuggling, he blew up his prison and remains on the run.`
};

export const BalthazarMoose: React.FC<{
  width?: number;
  height?: number;
  renderMode?: "2D" | "Pixelations";
}> = ({
  width = 120,
  height = 120,
  renderMode = "2D"
}) => {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    if (renderMode === "Pixelations") {
      drawBalthazarPixelations(ctx, 40, 20);
    } else {
      drawBalthazar2D(ctx, width / 2, height / 2);
    }
  }, [width, height, renderMode]);

  return (
    <div id="balthazar-moose-container" className="flex flex-col items-center p-2 rounded-lg bg-amber-950/40 text-amber-100 border border-amber-500/30">
      <canvas
        id="balthazar-moose-canvas"
        ref={canvasRef}
        width={width}
        height={height}
        className="drop-shadow-lg"
      />
      <div id="balthazar-moose-metadata" className="mt-2 text-center text-xs space-y-0.5">
        <p id="balthazar-moose-name" className="font-bold text-amber-300">{BalthazarMooseGeneral.name} (Gold Bull)</p>
        <p id="balthazar-moose-role" className="text-red-300">Role: Villain / Monkey Mount</p>
        <p id="balthazar-moose-height" className="text-slate-300">Height: {BALTHAZAR_DIMENSIONS.shoulderHeightFeet} ft</p>
      </div>
    </div>
  );
};

export default BalthazarMoose;
