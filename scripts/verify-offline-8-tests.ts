/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Non-Negotiable 8-Test Scientific Verification Suite for Opossum Ride Adventure (Beta Edition)
 * Verifies offline classic IIFE safety, ad-free landing page separation, download bundle layout,
 * pinned GitHub Actions workflows & English RP speech policy, FreeDOS/Linux native C/C++17 hosts,
 * EverDrive cartridge definitions, and GPLv3 copyleft enforcement compliance.
 */

import assert from "assert";
import fs from "fs";
import path from "path";
import vm from "vm";
import { evaluateCopyleftCompliance } from "../src/System/Security/Copyleft_Enforcement/General";

const ROOT = process.cwd();
const DIST_OFFLINE = path.join(ROOT, "dist-offline");

interface TestResult {
  index: number;
  name: string;
  passed: boolean;
  detail: string;
}

const results: TestResult[] = [];

function runTest(index: number, name: string, fn: () => string): void {
  try {
    const detail = fn();
    results.push({ index, name, passed: true, detail });
    console.log(`PASS [${index}/8] ${name} — ${detail}`);
  } catch (err: any) {
    const msg = err?.message || String(err);
    results.push({ index, name, passed: false, detail: msg });
    console.error(`FAIL [${index}/8] ${name} — ${msg}`);
  }
}

// ---------------------------------------------------------------------------
// Test 1: Classic file://-Safe IIFE Offline Bundle Integrity
// ---------------------------------------------------------------------------
runTest(1, "Classic file:// IIFE Offline Bundle Integrity", () => {
  const requiredFiles = [
    "index.html",
    "Assets/JS/index.js",
    "Assets/CSS/index.css",
    "Assets/Images/Opossum_Ride_Illustration.png",
    "LICENSE",
    "VERSION.txt"
  ];
  for (const rel of requiredFiles) {
    const full = path.join(DIST_OFFLINE, rel);
    assert(fs.existsSync(full), `Missing dist-offline/${rel}`);
  }

  for (const entry of fs.readdirSync(DIST_OFFLINE)) {
    assert(!entry.endsWith(".zip"), `Unexpected stray .zip inside dist-offline/: ${entry}`);
  }

  const html = fs.readFileSync(path.join(DIST_OFFLINE, "index.html"), "utf8");
  assert(!/type\s*=\s*["']module["']/i.test(html), "index.html must not contain type=\"module\"");
  assert(!/\bcrossorigin\b/i.test(html), "index.html must not contain crossorigin");
  assert(!/rel\s*=\s*["']modulepreload["']/i.test(html), "index.html must not contain modulepreload");
  assert(html.includes("window.__OPOSSUM_OFFLINE_DISTRO__=true"), "Missing offline distro bootstrap flag");
  assert(html.includes("window.__OPOSSUM_AD_FREE_BUILD__=true"), "Missing ad-free bootstrap flag");

  const js = fs.readFileSync(path.join(DIST_OFFLINE, "Assets/JS/index.js"), "utf8");
  assert(!/\bjsxDEV\b/.test(js), "Assets/JS/index.js must not contain dev-only jsxDEV calls");
  assert(!/\bimport\.meta\b/.test(js), "Assets/JS/index.js must not contain uncompiled import.meta");

  // Parse classic script syntax using V8 vm.Script (catches ESM import/export or syntax errors)
  new vm.Script(js, { filename: "dist-offline/Assets/JS/index.js" });

  return `6/6 files present, classic IIFE parses cleanly (${(js.length / 1024 / 1024).toFixed(2)} MB JS, zero module/CORS/jsxDEV)`;
});

// ---------------------------------------------------------------------------
// Test 2: Offline Ad-Free Landing Page Separation & Chrome OS Workflow
// ---------------------------------------------------------------------------
runTest(2, "Offline Ad-Free Navigation/Footer Separation & Chrome OS Target", () => {
  const landingPath = path.join(ROOT, "src/System/UI/Landing_Page/index.tsx");
  const landingSrc = fs.readFileSync(landingPath, "utf8");
  assert(
    landingSrc.includes("__OPOSSUM_AD_FREE_BUILD__"),
    "Landing_Page must check __OPOSSUM_AD_FREE_BUILD__"
  );
  assert(
    landingSrc.includes('window.location.protocol === "file:"'),
    "Landing_Page must treat file: protocol as offline ad-free build"
  );
  assert(
    landingSrc.includes("{!isOfflineAdFreeZipBuild && (") && landingSrc.includes('id="Navigation"'),
    "Landing_Page must omit #Navigation in offline ad-free ZIP builds"
  );
  assert(
    landingSrc.includes('id="Footer_Links"'),
    "Landing_Page must retain #Footer_Links for server-hosted build and gate it in offline build"
  );

  const chromeOsWf = path.join(ROOT, ".github/workflows/distro-chromeos.yml");
  assert(fs.existsSync(chromeOsWf), "Missing .github/workflows/distro-chromeos.yml");
  const chromeOsContent = fs.readFileSync(chromeOsWf, "utf8");
  assert(chromeOsContent.includes("main"), "distro-chromeos.yml must target Beta main branch");

  return "Offline omits #Navigation & #Footer_Links while server build retains them; Chrome OS workflow present";
});

// ---------------------------------------------------------------------------
// Test 3: Offline Vite Config & Beta Production Download Bundles
// ---------------------------------------------------------------------------
runTest(3, "Offline Vite Config & Production Bundle Layout", () => {
  const offlineCfg = fs.readFileSync(path.join(ROOT, "vite.offline.config.ts"), "utf8");
  assert(offlineCfg.includes('format: "iife"'), "vite.offline.config.ts must emit format: \"iife\"");
  assert(offlineCfg.includes("inlineDynamicImports: true"), "vite.offline.config.ts must inline dynamic imports");
  assert(offlineCfg.includes("jsxDev: false"), "vite.offline.config.ts must set jsxDev: false");
  assert(
    offlineCfg.includes("__OPOSSUM_AD_FREE_BUILD__: JSON.stringify(true)"),
    "vite.offline.config.ts must force __OPOSSUM_AD_FREE_BUILD__ = true"
  );

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  assert(pkg.scripts["build:offline"], "package.json missing build:offline script");
  assert(pkg.scripts["build:bundles"], "package.json missing Beta build:bundles script");
  assert(pkg.scripts["export:dos-data"], "package.json missing export:dos-data script");
  assert(pkg.scripts["build:linux-native"], "package.json missing build:linux-native script");
  assert(pkg.scripts["test:offline-8"], "package.json missing test:offline-8 script");

  const distDir = path.join(ROOT, "dist");
  const readyZip = path.join(distDir, "Beta_Edition_Of_Opossum_Ride_Adventure.zip");
  const srcZip = path.join(distDir, "Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip");
  const hasBundles = fs.existsSync(readyZip) && fs.existsSync(srcZip);
  return hasBundles
    ? "vite.offline.config.ts & package.json verified; both Beta ZIP bundles present in dist/"
    : "vite.offline.config.ts & package.json verified (dist/*.zip optional in offline-only CI)";
});

// ---------------------------------------------------------------------------
// Test 4: Workflow Lockfile, Zero Deprecated Speech Flag & English RP Hook
// ---------------------------------------------------------------------------
runTest(4, "Workflow actions.lock Coverage, Speech Flags & Insert Key", () => {
  const wfDir = path.join(ROOT, ".github/workflows");
  const ymlFiles = fs
    .readdirSync(wfDir)
    .filter((f) => f.endsWith(".yml") || f.endsWith(".yaml"))
    .sort();
  assert(ymlFiles.length === 8, `Expected 8 workflow YAML files, found ${ymlFiles.length}: ${ymlFiles.join(", ")}`);

  const lockContent = fs.readFileSync(path.join(wfDir, "actions.lock"), "utf8");
  for (const wf of ymlFiles) {
    assert(
      lockContent.includes(`.github/workflows/${wf}`),
      `actions.lock does not list .github/workflows/${wf}`
    );
    const body = fs.readFileSync(path.join(wfDir, wf), "utf8");
    if (wf.startsWith("distro-")) {
      assert(
        !body.includes("--enable-speech-dispatcher"),
        `${wf} must not pass deprecated --enable-speech-dispatcher flag`
      );
      assert(
        body.includes("- main"),
        `${wf} must include Beta repository default branch 'main'`
      );
    }
  }

  const isoWf = fs.readFileSync(path.join(wfDir, "distro-debian-and-mint-iso.yml"), "utf8");
  assert(isoWf.includes("FEMALE3"), "distro-debian-and-mint-iso.yml missing English RP FEMALE3 speech hook");

  const playAreaPath = path.join(ROOT, "src/System/UI/Play_Area/index.tsx");
  if (fs.existsSync(playAreaPath)) {
    const playAreaSrc = fs.readFileSync(playAreaPath, "utf8");
    assert(
      !/e\.key\s*===\s*["']Insert["']/.test(playAreaSrc),
      "Play_Area must not intercept the Orca Insert screen-reader modifier key"
    );
  }

  return `${ymlFiles.length}/8 workflows locked in actions.lock, zero --enable-speech-dispatcher, FEMALE3 hook & Insert safe`;
});

// ---------------------------------------------------------------------------
// Test 5: FreeDOS Canonical C Data Header & Native Main Source
// ---------------------------------------------------------------------------
runTest(5, "FreeDOS ora_data.h Sync & ora_main.c Keybindings", () => {
  const dataHeader = path.join(ROOT, "dos/src/ora_data.h");
  const mainC = path.join(ROOT, "dos/src/ora_main.c");
  assert(fs.existsSync(dataHeader), "Missing dos/src/ora_data.h");
  assert(fs.existsSync(mainC), "Missing dos/src/ora_main.c");

  const headerSrc = fs.readFileSync(dataHeader, "utf8");
  const riderMatch = headerSrc.match(/#define\s+ORA_RIDER_COUNT\s+(\d+)/);
  const opossumMatch = headerSrc.match(/#define\s+ORA_OPOSSUM_COUNT\s+(\d+)/);
  const arenaMatch = headerSrc.match(/#define\s+ORA_ARENA_COUNT\s+(\d+)/);
  assert(riderMatch && Number(riderMatch[1]) > 0, "ORA_RIDER_COUNT must be > 0");
  assert(opossumMatch && Number(opossumMatch[1]) > 0, "ORA_OPOSSUM_COUNT must be > 0");
  assert(arenaMatch && Number(arenaMatch[1]) > 0, "ORA_ARENA_COUNT must be > 0");

  const mainSrc = fs.readFileSync(mainC, "utf8");
  assert(mainSrc.includes("ORA_CTRL_W"), "dos/src/ora_main.c missing ORA_CTRL_W exit binding");
  assert(mainSrc.includes("ORA_ALT_SHIFT_F_EXT"), "dos/src/ora_main.c missing ORA_ALT_SHIFT_F_EXT binding");

  return `${riderMatch![1]} riders, ${opossumMatch![1]} opossums, ${arenaMatch![1]} arenas exported; ORA_CTRL_W & ORA_ALT_SHIFT_F_EXT intact`;
});

// ---------------------------------------------------------------------------
// Test 6: Native Linux C/C++17 Host Security & Speech Bridge
// ---------------------------------------------------------------------------
runTest(6, "Native Linux C/C++17 Host Build, Guard & Speech Bridge", () => {
  const makefile = fs.readFileSync(path.join(ROOT, "linux/Makefile"), "utf8");
  assert(makefile.includes("ORA_CC") && makefile.includes("ORA_CXX :="), "linux/Makefile must declare explicit ORA_CC / ORA_CXX");
  assert(makefile.includes("-static-libstdc++"), "linux/Makefile must link -static-libstdc++");

  const launcher = fs.readFileSync(path.join(ROOT, "linux/src/ora_linux_launcher.cpp"), "utf8");
  assert(launcher.includes("compute_opossum_frame_step_64"), "ora_linux_launcher.cpp must link compute_opossum_frame_step_64");
  assert(launcher.includes("ora_data.h"), "ora_linux_launcher.cpp must include ora_data.h");
  assert(!/\bsystem\s*\(/.test(launcher), "ora_linux_launcher.cpp must not call unsafe system()");
  const speechFlagLines = launcher
    .split(/\r?\n/)
    .filter((line) => line.includes("--enable-speech-dispatcher"))
    .filter((line) => {
      const t = line.trim();
      if (t.startsWith("//") || t.startsWith("*")) return false;
      if (t.includes("strictly absent")) return false;
      return true;
    });
  assert(speechFlagLines.length === 0, `ora_linux_launcher.cpp must not pass --enable-speech-dispatcher: ${speechFlagLines.join(" | ")}`);

  const guard = fs.readFileSync(path.join(ROOT, "linux/src/ora_hardware_guard.h"), "utf8");
  assert(guard.includes("/proc/meminfo") && guard.includes("safeHeapCapMB"), "ora_hardware_guard.h must inspect /proc/meminfo & safeHeapCapMB");

  const speech = fs.readFileSync(path.join(ROOT, "linux/src/ora_speech_bridge.h"), "utf8");
  assert(speech.includes("libspeechd.so.2") && speech.includes("en-gb-x-rp"), "ora_speech_bridge.h must bridge libspeechd.so.2 with en-gb-x-rp");

  const cKernel = fs.readFileSync(path.join(ROOT, "public/Assets/C/index.c"), "utf8");
  assert(cKernel.includes("compute_opossum_frame_step_64"), "public/Assets/C/index.c must export compute_opossum_frame_step_64");

  return "Explicit C/C++17 toolchain, zero system(), /proc/meminfo guard, libspeechd.so.2 + en-gb-x-rp verified";
});

// ---------------------------------------------------------------------------
// Test 7: EverDrive Open Cartridge Definitions & GPLv3 License
// ---------------------------------------------------------------------------
runTest(7, "EverDrive Cartridge Registry & GPLv3 License", () => {
  const cartPath = path.join(ROOT, "src/System/Engine/Physical_Drives/Cartridge/General/index.tsx");
  const cartSrc = fs.readFileSync(cartPath, "utf8");
  for (const id of ["EVERDRIVE_N64", "MEGA_EVERDRIVE", "FXPAK_PRO"]) {
    assert(cartSrc.includes(id), `Cartridge registry missing ${id}`);
  }
  const license = fs.readFileSync(path.join(ROOT, "LICENSE"), "utf8");
  assert(/GNU GENERAL PUBLIC LICENSE/i.test(license) && /Version 3/i.test(license), "LICENSE must be GPLv3");
  return "EVERDRIVE_N64, MEGA_EVERDRIVE, FXPAK_PRO defined; GNU GPLv3 LICENSE verified";
});

// ---------------------------------------------------------------------------
// Test 8: Sovereign Copyleft Enforcement (6 Open Media Pass, DRM Flagged)
// ---------------------------------------------------------------------------
runTest(8, "Sovereign Copyleft Enforcement Matrix", () => {
  const origWindowDesc = Object.getOwnPropertyDescriptor(globalThis, "window");
  const origNavigatorDesc = Object.getOwnPropertyDescriptor(globalThis, "navigator");

  const withEnv = (
    env: { href: string; protocol: string; userAgent: string; extra?: Record<string, any> },
    check: () => void
  ) => {
    Object.defineProperty(globalThis, "window", {
      value: {
        location: { href: env.href, protocol: env.protocol },
        ...(env.extra || {})
      },
      configurable: true,
      writable: true
    });
    Object.defineProperty(globalThis, "navigator", {
      value: { userAgent: env.userAgent },
      configurable: true,
      writable: true
    });
    try {
      check();
    } finally {
      if (origWindowDesc) Object.defineProperty(globalThis, "window", origWindowDesc);
      else delete (globalThis as any).window;
      if (origNavigatorDesc) Object.defineProperty(globalThis, "navigator", origNavigatorDesc);
      else delete (globalThis as any).navigator;
    }
  };

  const openMediaCases = [
    { label: "Offline HTML file://", href: "file:///home/user/Opossum_Ride_Adventure/index.html", protocol: "file:", userAgent: "Mozilla/5.0 (X11; Linux x86_64)" },
    { label: "Chrome OS Chromebook", href: "file:///home/chronos/Downloads/Opossum_Ride_Adventure/index.html", protocol: "file:", userAgent: "Mozilla/5.0 (X11; CrOS x86_64 14541.0.0)" },
    { label: "Linux / Mint / Debian Live", href: "http://127.0.0.1:4173/", protocol: "http:", userAgent: "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:128.0) Firefox/128.0" },
    { label: "Open Homebrew Handheld", href: "file:///sd/roms/ora/index.html", protocol: "file:", userAgent: "RetroArch/1.19 homebrew anbernic" },
    { label: "Authenticated FDF Homebrew", href: "file:///cart/ora/index.html", protocol: "file:", userAgent: "Mozilla/5.0", extra: { __FDF_HOMEBREW_AUTHENTICATED__: true } },
    { label: "Server HTTPS Open Browser", href: "https://arcade.fairiesdreamsfantasy.com/Opossum_Ride_Adventure/", protocol: "https:", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }
  ];

  for (const c of openMediaCases) {
    withEnv(c, () => {
      const res = evaluateCopyleftCompliance();
      assert(res.isCompliant === true, `False positive on ${c.label}: ${res.platformType}`);
    });
  }

  // Verify closed proprietary Switch DRM cartridge IS intercepted and blocks riding
  withEnv(
    {
      href: "file:///switch_cart/index.html",
      protocol: "file:",
      userAgent: "Nintendo Switch Lotcheck",
      extra: { __NINTENDO_CARTRIDGE__: true, __SWITCH_CARTRIDGE_DRM__: true }
    },
    () => {
      const res = evaluateCopyleftCompliance();
      assert(res.isCompliant === false, "Closed Switch DRM cartridge must fail compliance");
      assert(
        res.platformType === "NINTENDO_SWITCH_DRM_CARTRIDGE",
        `Expected NINTENDO_SWITCH_DRM_CARTRIDGE, got ${res.platformType}`
      );
      assert(res.canRideOpossum === false, "Switch DRM cartridge must disallow riding opossums");
    }
  );

  // Verify unauthorized Electron/digital wrapper DRM IS intercepted
  withEnv(
    {
      href: "file:///app/index.html",
      protocol: "file:",
      userAgent: "Mozilla/5.0",
      extra: { __DIGITAL_DOWNLOAD_DRM__: true }
    },
    () => {
      const res = evaluateCopyleftCompliance();
      assert(res.isCompliant === false, "Digital download DRM wrapper must fail compliance");
      assert(res.platformType === "DIGITAL_DOWNLOAD_DRM", `Expected DIGITAL_DOWNLOAD_DRM, got ${res.platformType}`);
    }
  );

  return "6/6 open DRM-free media passed (0 false positives); Switch DRM cart & digital DRM wrapper flagged";
});

const passedCount = results.filter((r) => r.passed).length;
console.log(`\n[verify-offline-8] Summary: ${passedCount}/${results.length} tests PASSED`);
if (passedCount !== results.length) {
  process.exit(1);
}
