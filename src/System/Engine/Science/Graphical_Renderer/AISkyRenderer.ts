/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GameLevel } from "../../../../types";

type RgbTuple = [number, number, number];

function parseHexColor(hex: string | undefined, fallback: RgbTuple): RgbTuple {
  if (!hex || typeof hex !== "string") return fallback;
  const cleaned = hex.trim().replace(/^#/, "");
  if (cleaned.length === 3) {
    const r = parseInt(cleaned[0] + cleaned[0], 16);
    const g = parseInt(cleaned[1] + cleaned[1], 16);
    const b = parseInt(cleaned[2] + cleaned[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return [r, g, b];
    }
  } else if (cleaned.length === 6) {
    const r = parseInt(cleaned.slice(0, 2), 16);
    const g = parseInt(cleaned.slice(2, 4), 16);
    const b = parseInt(cleaned.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return [r, g, b];
    }
  }
  return fallback;
}

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function lerpRgb(a: RgbTuple, b: RgbTuple, t: number): RgbTuple {
  const k = Math.max(0, Math.min(1, t));
  return [
    clampByte(a[0] + (b[0] - a[0]) * k),
    clampByte(a[1] + (b[1] - a[1]) * k),
    clampByte(a[2] + (b[2] - a[2]) * k)
  ];
}

function rgbCss(c: RgbTuple, alpha = 1): string {
  return alpha >= 0.999
    ? `rgb(${c[0]}, ${c[1]}, ${c[2]})`
    : `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

function hashSeed(input: string, base: number): number {
  let h = (base ^ 0x811c9dc5) >>> 0;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

function createMulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function computeRelativeLuminance(rgb: RgbTuple): number {
  const [r, g, b] = rgb.map((v) => v / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export interface GeminiSkyRenderParams {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  horizonY: number;
  cameraX: number;
  cameraZ: number;
  currentLevel: GameLevel;
  gameState?: any;
}

/**
 * Isolated Scientific Atmospheric Sky Renderer for Gemini AI-Generated Arenas.
 * Strictly invoked ONLY when an active Gemini API key generated the arena (`isGeminiSky === true`).
 * Local arenas keep their authentic night starry skies untouched.
 */
export function renderGeminiAISky({
  ctx,
  width,
  horizonY,
  cameraX,
  cameraZ,
  currentLevel,
  gameState
}: GeminiSkyRenderParams): void {
  const visuals = currentLevel.visuals;
  const skyHex = visuals?.skyColor || "#1E3A8A";
  const horizonHex = visuals?.horizonColor || "#F59E0B";

  const zenithRgb = parseHexColor(skyHex, [30, 58, 138]);
  const horizonRgb = parseHexColor(horizonHex, [245, 158, 11]);

  const timeLabel = visuals?.timeOfDayLabel || "";
  const celestial = Array.isArray(visuals?.celestialBodies) ? visuals.celestialBodies : [];
  const rayleigh = typeof visuals?.rayleighFactor === "number"
    ? Math.max(0.3, Math.min(2.0, visuals.rayleighFactor))
    : 1.0;
  const fogDensity = typeof visuals?.fogDensity === "number"
    ? Math.max(0.002, Math.min(0.15, visuals.fogDensity))
    : 0.02;

  const animSec =
    typeof gameState?.lastTime === "number" && gameState.lastTime > 0
      ? gameState.lastTime * 0.001
      : typeof performance !== "undefined"
      ? performance.now() * 0.001
      : 0;

  const windSpeed = typeof (currentLevel as any).windSpeed === "number" ? (currentLevel as any).windSpeed : 3.0;
  const seedVal = hashSeed(currentLevel.placeId || currentLevel.name || "ai_sky", (currentLevel.id || 1) * 997);
  const rand = createMulberry32(seedVal);

  const zenithLum = computeRelativeLuminance(zenithRgb);
  const isNocturnal =
    timeLabel === "Midnight Aurora" ||
    timeLabel === "Starlight" ||
    celestial.some((b: string) => /aurora|milky_way|polaris|crescent_moon/i.test(b)) ||
    zenithLum < 0.12;
  const isTwilight =
    timeLabel === "Golden Hour" ||
    timeLabel === "Dusk" ||
    timeLabel === "Dawn" ||
    celestial.some((b: string) => /low_golden_sun|evening_star/i.test(b));
  const isDaylight =
    timeLabel === "Midday" ||
    celestial.some((b: string) => /zenith_blazing_sun/i.test(b)) ||
    (!isNocturnal && zenithLum >= 0.22);

  // 1. Multi-stop Rayleigh + Mie Atmospheric Dome Gradient
  // Rayleigh scattering bends blue/violet higher and warm amber/cyan nearer horizon
  const midScatterTint: RgbTuple = isTwilight
    ? lerpRgb(zenithRgb, [180, 110, 145], 0.42 * Math.min(1.3, rayleigh))
    : isNocturnal
    ? lerpRgb(zenithRgb, horizonRgb, 0.28)
    : lerpRgb(zenithRgb, horizonRgb, 0.45);

  const lowerMieHaze = lerpRgb(horizonRgb, [255, 245, 225], Math.min(0.35, fogDensity * 3.0));

  const domeGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  domeGrad.addColorStop(0.0, rgbCss(zenithRgb));
  domeGrad.addColorStop(0.38, rgbCss(lerpRgb(zenithRgb, midScatterTint, 0.55)));
  domeGrad.addColorStop(0.76, rgbCss(lerpRgb(midScatterTint, horizonRgb, 0.65)));
  domeGrad.addColorStop(1.0, rgbCss(lowerMieHaze));
  ctx.fillStyle = domeGrad;
  ctx.fillRect(0, 0, width, horizonY + 1);

  // Camera yaw/lateral parallax offset so sky rotates naturally as player steers across lanes
  const skyParallaxX = -cameraX * 3.2;

  // 2. Astronomical Starfield & Milky Way Dust Band (Only in Night / Aurora / Twilight skies)
  if (isNocturnal || isTwilight) {
    const starFadeCeiling = isNocturnal ? 0.92 : 0.45;
    const starCount = isNocturnal ? 85 : 40;

    // Subtle Milky Way diagonal band when requested or during dark Starlight/Aurora nights
    if (isNocturnal && (celestial.includes("milky_way_band") || zenithLum < 0.08)) {
      ctx.save();
      ctx.translate(width * 0.52 + skyParallaxX * 0.35, horizonY * 0.42);
      ctx.rotate(-0.42);
      const bandGrad = ctx.createLinearGradient(0, -horizonY * 0.26, 0, horizonY * 0.26);
      bandGrad.addColorStop(0.0, "rgba(148, 163, 255, 0)");
      bandGrad.addColorStop(0.5, "rgba(186, 200, 255, 0.08)");
      bandGrad.addColorStop(1.0, "rgba(148, 163, 255, 0)");
      ctx.fillStyle = bandGrad;
      ctx.fillRect(-width * 0.75, -horizonY * 0.26, width * 1.5, horizonY * 0.52);
      ctx.restore();
    }

    // Spectral blackbody star palette: O/B blue-white, A/F pure white, G/K warm amber
    const spectralPalette: RgbTuple[] = [
      [196, 224, 255],
      [248, 250, 255],
      [255, 244, 214],
      [255, 214, 170]
    ];

    for (let i = 0; i < starCount; i += 1) {
      const baseX = rand() * width;
      const altRatio = Math.pow(rand(), 0.78); // More stars higher in the dome
      const sy = Math.max(4, (1 - altRatio) * horizonY * 0.88);
      const sx = ((baseX + skyParallaxX * 0.45) % width + width) % width;
      const magnitude = rand();
      const radius = magnitude > 0.92 ? 1.85 : magnitude > 0.65 ? 1.25 : 0.75;
      const spectral = spectralPalette[Math.floor(rand() * spectralPalette.length)];
      const twinklePhase = rand() * Math.PI * 2;
      const twinkleSpeed = 1.4 + rand() * 2.4;
      const scintillation = 0.72 + 0.28 * Math.sin(animSec * twinkleSpeed + twinklePhase);
      const altitudeVisibility = Math.max(0.15, 1 - (sy / horizonY) * 0.85);
      const alpha = starFadeCeiling * altitudeVisibility * scintillation;

      ctx.fillStyle = rgbCss(spectral, alpha);
      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Advance PRNG consistently so non-star celestial placements remain stable
    for (let i = 0; i < 40; i += 1) rand();
  }

  // 3. Harmonic Aurora Borealis Curtain (Midnight Aurora / waving_green_aurora_curtain)
  if (timeLabel === "Midnight Aurora" || celestial.includes("waving_green_aurora_curtain")) {
    ctx.save();
    const curtainBands = 2;
    for (let b = 0; b < curtainBands; b += 1) {
      const baseAlt = horizonY * (0.24 + b * 0.14);
      const curtainGrad = ctx.createLinearGradient(0, baseAlt - 55, 0, baseAlt + 28);
      curtainGrad.addColorStop(0.0, "rgba(16, 185, 129, 0)");
      curtainGrad.addColorStop(0.55, b === 0 ? "rgba(52, 211, 153, 0.24)" : "rgba(167, 139, 250, 0.18)");
      curtainGrad.addColorStop(1.0, "rgba(16, 185, 129, 0)");

      ctx.fillStyle = curtainGrad;
      ctx.beginPath();
      const stepPx = Math.max(24, Math.floor(width / 22));
      ctx.moveTo(0, baseAlt - 55);
      for (let x = 0; x <= width + stepPx; x += stepPx) {
        const wave =
          Math.sin(x * 0.008 + animSec * 0.55 + b * 1.7) * 16 +
          Math.cos(x * 0.015 - animSec * 0.35) * 9;
        ctx.lineTo(x, baseAlt + wave);
      }
      ctx.lineTo(width, baseAlt - 55);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // 4. Solar / Lunar Disc & Mie Atmospheric Halo Projection
  const hasSun =
    celestial.some((b: string) => /sun/i.test(b)) ||
    timeLabel === "Golden Hour" ||
    timeLabel === "Midday" ||
    timeLabel === "Dawn";
  const hasMoon =
    celestial.some((b: string) => /moon/i.test(b)) ||
    (isNocturnal && !celestial.includes("waving_green_aurora_curtain"));

  if (hasSun) {
    const isHighSun = celestial.includes("zenith_blazing_sun") || timeLabel === "Midday";
    const sunX = width * (0.28 + rand() * 0.44) + skyParallaxX * 0.6;
    const sunY = isHighSun ? horizonY * 0.24 : horizonY * 0.72;
    const coreRadius = isHighSun ? Math.min(width, horizonY) * 0.07 : Math.min(width, horizonY) * 0.095;
    const haloRadius = coreRadius * 3.8;

    const haloGrad = ctx.createRadialGradient(sunX, sunY, coreRadius * 0.25, sunX, sunY, haloRadius);
    if (isHighSun) {
      haloGrad.addColorStop(0.0, "rgba(255, 253, 240, 0.96)");
      haloGrad.addColorStop(0.22, "rgba(254, 249, 195, 0.55)");
      haloGrad.addColorStop(0.6, "rgba(186, 230, 253, 0.16)");
      haloGrad.addColorStop(1.0, "rgba(186, 230, 253, 0)");
    } else {
      haloGrad.addColorStop(0.0, "rgba(255, 247, 214, 0.94)");
      haloGrad.addColorStop(0.28, "rgba(251, 191, 36, 0.45)");
      haloGrad.addColorStop(0.65, "rgba(249, 115, 22, 0.14)");
      haloGrad.addColorStop(1.0, "rgba(249, 115, 22, 0)");
    }

    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, haloRadius, 0, Math.PI * 2);
    ctx.fill();
  } else if (hasMoon) {
    const moonX = width * (0.22 + rand() * 0.56) + skyParallaxX * 0.55;
    const moonY = horizonY * (0.2 + rand() * 0.26);
    const moonRadius = Math.max(10, Math.min(width, horizonY) * 0.048);

    const moonHalo = ctx.createRadialGradient(moonX, moonY, moonRadius * 0.4, moonX, moonY, moonRadius * 3.2);
    moonHalo.addColorStop(0.0, "rgba(226, 232, 240, 0.35)");
    moonHalo.addColorStop(1.0, "rgba(226, 232, 240, 0)");
    ctx.fillStyle = moonHalo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonRadius * 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Crisp crescent or gibbous lunar disc using composited mask on sky background
    ctx.fillStyle = "rgba(241, 245, 249, 0.92)";
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
    ctx.fill();

    if (celestial.includes("subtle_crescent_moon") || rand() > 0.4) {
      ctx.fillStyle = rgbCss(lerpRgb(zenithRgb, horizonRgb, 0.35));
      ctx.beginPath();
      ctx.arc(moonX + moonRadius * 0.42, moonY - moonRadius * 0.18, moonRadius * 0.88, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 5. Wind-Driven Stratified Atmospheric Cloud Bands (Daylight / Twilight / High Fog)
  const cloudDensity = typeof visuals?.cloudDensity === "number"
    ? Math.max(0, Math.min(1, visuals.cloudDensity))
    : isDaylight
    ? 0.55
    : isTwilight
    ? 0.42
    : Math.min(0.28, fogDensity * 4.5);

  if (cloudDensity > 0.08) {
    const cloudCount = Math.max(2, Math.round(cloudDensity * 8));
    const cloudDrift = animSec * (2.5 + windSpeed * 1.1) + cameraZ * 0.35;
    const cloudBaseRgb: RgbTuple = isNocturnal
      ? lerpRgb(horizonRgb, [148, 163, 184], 0.35)
      : isTwilight
      ? lerpRgb(horizonRgb, [255, 237, 213], 0.5)
      : [255, 255, 255];

    for (let c = 0; c < cloudCount; c += 1) {
      const spanW = width * (0.22 + rand() * 0.24);
      const spanH = Math.max(10, horizonY * (0.045 + rand() * 0.045));
      const cy = horizonY * (0.28 + rand() * 0.44);
      const rawX = (rand() * (width + spanW) + cloudDrift * (0.6 + c * 0.12) + skyParallaxX * 0.75) % (width + spanW);
      const cx = rawX - spanW * 0.5;
      const alpha = (isNocturnal ? 0.11 : 0.22) * cloudDensity;

      const cGrad = ctx.createRadialGradient(cx, cy, spanH * 0.2, cx, cy, spanW * 0.55);
      cGrad.addColorStop(0.0, rgbCss(cloudBaseRgb, alpha));
      cGrad.addColorStop(1.0, rgbCss(cloudBaseRgb, 0));
      ctx.fillStyle = cGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, spanW * 0.55, spanH, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 6. Subtle Horizon Atmospheric Haze Band for Seamless 3D Depth Integration
  const hazeAlpha = Math.min(0.32, 0.08 + fogDensity * 2.2);
  const hazeGrad = ctx.createLinearGradient(0, horizonY * 0.82, 0, horizonY);
  hazeGrad.addColorStop(0.0, rgbCss(lowerMieHaze, 0));
  hazeGrad.addColorStop(1.0, rgbCss(lowerMieHaze, hazeAlpha));
  ctx.fillStyle = hazeGrad;
  ctx.fillRect(0, horizonY * 0.82, width, horizonY * 0.18 + 1);
}
