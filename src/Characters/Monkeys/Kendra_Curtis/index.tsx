/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Monkeys/Kendra_Curtis
 * Consolidated losslessly from 12 source files.
 */


import { MonkeyCharacter } from "../Colt_Gray";

// ============================================================================
// Module: Color_Palette/index.tsx
// ============================================================================

export const KENDRA_CURTIS_COLORS = {
  skinTone: "#F5C7A9", // Peach (White ethnicity)
  skinToneName: "Peach",
  hair: "#FEF08A", // Brilliant Blond
  hairHighlight: "#FACC15",
  eyes: "#22C55E", // Emerald Green
  dress: "#FFFFFF", // White Pencil Dress
  dressAccent: "#F8FAFC",
  pantyhoseUnderlayer: "#FAFAFA", // White pantyhose beneath gold stockings
  stockingsTopLayer: "#EAB308", // Shimmering Gold Stockings
  stockingsShimmer: "#FDE047",
  highHeels: "#A855F7", // Royal Purple High Heels
  highHeelsShadow: "#7E22CE",
  crossPendant: "#FACC15", // Gold Cross
  scrollParchment: "#FEF3C7", // Birch-Bark Preaching Scroll
  scrollBinding: "#78350F"
};

// ============================================================================
// Module: Animations/2-D/index.tsx
// ============================================================================

export function drawKendraCurtis2D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  // Head & Blond Hair
  ctx.fillStyle = KENDRA_CURTIS_COLORS.hair;
  ctx.beginPath();
  ctx.arc(px, py - oh * 0.85, ow * 0.22, 0, Math.PI * 2);
  ctx.fill();

  // Peach Skin Face
  ctx.fillStyle = KENDRA_CURTIS_COLORS.skinTone;
  ctx.beginPath();
  ctx.arc(px, py - oh * 0.82, ow * 0.16, 0, Math.PI * 2);
  ctx.fill();

  // White Pencil Dress Torso
  ctx.fillStyle = KENDRA_CURTIS_COLORS.dress;
  ctx.fillRect(px - ow * 0.14, py - oh * 0.65, ow * 0.28, oh * 0.4);

  // Gold Stockings Legs
  ctx.fillStyle = KENDRA_CURTIS_COLORS.stockingsTopLayer;
  ctx.fillRect(px - ow * 0.12, py - oh * 0.25, ow * 0.08, oh * 0.22);
  ctx.fillRect(px + ow * 0.04, py - oh * 0.25, ow * 0.08, oh * 0.22);

  // Purple High Heels
  ctx.fillStyle = KENDRA_CURTIS_COLORS.highHeels;
  ctx.fillRect(px - ow * 0.14, py - oh * 0.04, ow * 0.11, oh * 0.04);
  ctx.fillRect(px + ow * 0.03, py - oh * 0.04, ow * 0.11, oh * 0.04);
}

// ============================================================================
// Module: Animations/3-D/index.tsx
// ============================================================================

export function drawKendraCurtis3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  const mx = px;
  const bodyY = py - oh * 0.65;
  const headY = py - oh * 0.85;

  // Tailored White Pencil Dress
  ctx.fillStyle = KENDRA_CURTIS_COLORS.dress;
  ctx.beginPath();
  ctx.moveTo(mx - ow * 0.16, bodyY - oh * 0.1);
  ctx.lineTo(mx + ow * 0.16, bodyY - oh * 0.1);
  ctx.lineTo(mx + ow * 0.12, bodyY + oh * 0.35);
  ctx.lineTo(mx - ow * 0.12, bodyY + oh * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Legs with Gold Stockings over White Pantyhose
  ctx.fillStyle = KENDRA_CURTIS_COLORS.stockingsTopLayer;
  ctx.fillRect(mx - ow * 0.11, bodyY + oh * 0.35, ow * 0.08, oh * 0.25);
  ctx.fillRect(mx + ow * 0.03, bodyY + oh * 0.35, ow * 0.08, oh * 0.25);

  // Royal Purple High Heels
  ctx.fillStyle = KENDRA_CURTIS_COLORS.highHeels;
  ctx.beginPath();
  ctx.rect(mx - ow * 0.13, bodyY + oh * 0.6, ow * 0.11, oh * 0.04);
  ctx.rect(mx + ow * 0.01, bodyY + oh * 0.6, ow * 0.11, oh * 0.04);
  ctx.fill();

  // Head with Peach Skin
  ctx.fillStyle = KENDRA_CURTIS_COLORS.skinTone;
  ctx.beginPath();
  ctx.arc(mx, headY, ow * 0.14, 0, Math.PI * 2);
  ctx.fill();

  // Brilliant Blond Hair
  ctx.fillStyle = KENDRA_CURTIS_COLORS.hair;
  ctx.beginPath();
  ctx.arc(mx, headY - 4, ow * 0.16, Math.PI, Math.PI * 2);
  ctx.fill();

  // Emerald Green Eyes
  ctx.fillStyle = KENDRA_CURTIS_COLORS.eyes;
  ctx.fillRect(mx - 5, headY - 2, 3, 3);
  ctx.fillRect(mx + 2, headY - 2, 3, 3);

  // Gold Cross Pendant
  ctx.fillStyle = KENDRA_CURTIS_COLORS.crossPendant;
  ctx.fillRect(mx - 1.5, bodyY - oh * 0.08, 3, 10);
  ctx.fillRect(mx - 5, bodyY - oh * 0.05, 10, 3);
}

// ============================================================================
// Module: Animations/Geometry/index.tsx
// ============================================================================

export const KENDRA_CURTIS_GEOMETRY = {
  heightScaleRatio: 82 / 58,
  pencilDressTaper: 0.75,
  heelElevationOffset: 4.5,
  pantyhoseDoubleLayerThickness: 0.002
};

// ============================================================================
// Module: Animations/Pixelations/index.tsx
// ============================================================================

export function getKendraCurtisPixelationSettings(pixelSize: number) {
  return {
    characterId: "kendra_curtis",
    troop: "Curtis",
    statureMultiplier: 1.41,
    shimmerEffect: pixelSize > 1 ? 0.35 : 0.0
  };
}

// ============================================================================
// Module: Animations/Polygons/index.tsx
// ============================================================================

export function drawKendraCurtisPolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  ctx.strokeStyle = KENDRA_CURTIS_COLORS.highHeels;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(px - ow * 0.2, py - oh * 0.9, ow * 0.4, oh * 0.9);
}

// ============================================================================
// Module: Description/Dimensions/index.tsx
// ============================================================================

export const KENDRA_CURTIS_DIMENSIONS = {
  heightInches: 82,
  heightFeetFormatted: "6 feet 10 inches",
  heightCentimeters: 208.28,
  shoulderWidthInches: 28,
  torsoLengthInches: 36,
  legLengthInches: 46,
  heelHeightInches: 4.5,
  totalElevationWithHeelsInches: 86.5
};

// ============================================================================
// Module: Description/index.tsx
// ============================================================================

export const KENDRA_CURTIS_BIOGRAPHY = {
  title: "Canonical Biography of Kendra Curtis",
  childhood: "When Kendra was a child, she lived in a family where parts of her family owned a piece of land that was an enormous rural homestead. It featured an expansive farm where they raised cattle, chickens, and pigs. Kendra lived with her mother who was an ultra-strict Evangelical with documented anger management issues. Prior to Kendra being born, her mother had to attend mandatory anger management classes alongside others and had to demonstrate proof of proper child-rearing practices.",
  upbringingAndSchooling: "When Kendra was born, she was raised strictly Evangelical while large surrounding portions of the city embraced peaceful Rastafarian ways. The last known Evangelical church stood secluded in the city, operating its own enclosed internal school where Kendra received religious home-schooling (inspired by the real-world Duggars). She was strictly mandated to adhere to biblically literal attire—she was forbidden from wearing jeans or secular apparel, restricted entirely to conservative female dress.",
  adolescenceAndRefusalOfWork: "At 16 years of age, Kendra adamantly refused to obtain standard secular employment, fiercely opposing working for outside companies. Her family turned to content creation, which quickly subjected them to substantial governmental taxation prior to a historic systemic government shutdown brought about by corrupt officialdom.",
  adulthoodAndFosterIntervention: "At age 21, Kendra started having children of her own, enforcing strict Evangelical doctrine. However, she systematically mooched off public resources, defrauding food assistance and cash assistance programs while barring her children from attending public schools. As a consequence of fraud and neglect, her children were repeatedly placed in and out of foster care, leading them to ultimately follow an entirely different path in life.",
  vengeanceAndPublicSchoolCatastrophe: "As years progressed, Kendra accrued overwhelming tax liabilities and sought calculated retribution against the state. Upon locating her grown children attending a secular public school, her cult instigated a catastrophic attack. The resultant explosion devastated the school, destroying their domestic science animals—rabbits, mice, rats, and hamsters—and tragically wiping out the wild opossum family living peacefully in the school rooftop garden.",
  currentStatus: "Today, Kendra Curtis is a dangerous fugitive and self-appointed cult leader commanding troop forces of Evangelical monkeys. Towering at 6 feet 10 inches in her white pencil dress, layered white pantyhose beneath shimmering gold stockings, and royal purple high heels, she coordinates troop blockades with theatrical self-righteousness, confronting the peaceful, 10,000% Babylon-Free riders and their brave Crafted Opossums."
};

// ============================================================================
// Module: General/index.tsx
// ============================================================================

export interface KendraCurtisConfig {
  id: string;
  name: string;
  maidenOrFullName: string;
  gender: "Female";
  species: "Monkey";
  troop: "Curtis";
  role: "Evangelical Cult Leader / Faction Commander";
  religion: "Evangelical (ultra-Christian)";
  heightInches: number;
  heightFeetFormatted: string;
  physicality: {
    skinColor: string;
    skinColorHex: string;
    hairColor: string;
    hairColorHex: string;
    eyeColor: string;
    eyeColorHex: string;
  };
  attire: {
    dress: string;
    underlayerHosiery: string;
    topHosiery: string;
    footwear: string;
    accessories: string[];
  };
  mountAffinity: {
    primary: string;
    secondary: string;
    ridesMooseExclusively: boolean;
  };
}

export const KENDRA_CURTIS_CONFIG: KendraCurtisConfig = {
  id: "kendra_curtis",
  name: "Kendra",
  maidenOrFullName: "Kendra Curtis",
  gender: "Female",
  species: "Monkey",
  troop: "Curtis",
  role: "Evangelical Cult Leader / Faction Commander",
  religion: "Evangelical (ultra-Christian)",
  heightInches: 82, // 6 feet 10 inches
  heightFeetFormatted: "6 feet 10 inches (6'10\")",
  physicality: {
    skinColor: "Peach (White ethnicity)",
    skinColorHex: KENDRA_CURTIS_COLORS.skinTone,
    hairColor: "Blond",
    hairColorHex: KENDRA_CURTIS_COLORS.hair,
    eyeColor: "Green",
    eyeColorHex: KENDRA_CURTIS_COLORS.eyes
  },
  attire: {
    dress: "Form-fitting White Pencil Dress",
    underlayerHosiery: "White pantyhose worn beneath gold stockings",
    topHosiery: "Shimmering Gold Stockings worn over white pantyhose",
    footwear: "Royal Purple High Heels with pronounced arches",
    accessories: [
      "Biblically compliant female attire",
      "Solid Gold Cross Pendant Necklace",
      "Birch-Bark Leather-Bound Preaching Scroll",
      "Polished Brass Brooch"
    ]
  },
  mountAffinity: {
    primary: "Giant Moose",
    secondary: "Wild Mustang",
    ridesMooseExclusively: false
  }
};

// ============================================================================
// Module: profile.ts
// ============================================================================

export const KENDRA_CURTIS_MONKEY: MonkeyCharacter & {
  troop: string;
  gender: string;
  hosieryLayering: string;
  canonicalBiography: typeof KENDRA_CURTIS_BIOGRAPHY;
} = {
  name: "Kendra Curtis",
  troop: "Curtis",
  gender: "Female",
  race: "White",
  furColor: "Blond",
  attire: "White pencil dress, white pantyhose beneath gold stockings, royal purple high heels, and solid gold cross pendant",
  hosieryLayering: "White pantyhose underlayer beneath shimmering gold stockings",
  religion: "Evangelical (ultra-Christian)",
  height: "6 feet 10 inches",
  weight: "175 lbs",
  status: "Fugitive Cult Leader / Faction Commander",
  criminalHistory: [
    "Welfare and public assistance fraud (food & cash assistance)",
    "Severe tax evasion and sovereign-citizen debt default",
    "School bombing / assault with explosive ordnance",
    "Destruction of rooftop wildlife sanctuary (wiping out pet rodents and rooftop opossums)",
    "Unlawful troop conspiracy & illegal highway blockades",
    "Christian extremist terrorism"
  ],
  description: KENDRA_CURTIS_BIOGRAPHY.currentStatus,
  canonicalBiography: KENDRA_CURTIS_BIOGRAPHY
};

// ============================================================================
// Module: index.tsx
// ============================================================================

const Animations = {
  KENDRA_CURTIS_GEOMETRY,
  drawKendraCurtis2D,
  drawKendraCurtis3D,
  drawKendraCurtisPolygons,
  getKendraCurtisPixelationSettings
};

export const KendraCurtisCharacter = {
  config: KENDRA_CURTIS_CONFIG,
  profile: KENDRA_CURTIS_MONKEY,
  dimensions: KENDRA_CURTIS_DIMENSIONS,
  biography: KENDRA_CURTIS_BIOGRAPHY,
  colors: KENDRA_CURTIS_COLORS,
  animations: Animations
};

export default KendraCurtisCharacter;
