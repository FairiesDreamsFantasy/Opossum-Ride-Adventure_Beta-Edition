/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Pre-Flight Boot Sentinel
 * Scientific degassing & self-healing engine for development server lifecycle.
 * Inspired by controlled degassing columns (Lake Nyos safety principles).
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { execFileSync } from 'child_process';

const ROOT_DIR = process.cwd();
const AUDIT_ONLY = process.argv.includes('--audit') || process.argv.includes('--check-only');
const REPO_URL = process.env.OPOSSUM_REPO_URL || 'https://github.com/FairiesDreamsFantasy/Opossum-Ride-Adventure_Beta-Edition.git';
// Full 11,468-file (5,914 functional src/) historical snapshot inside the exact same connected Beta Edition repository
const FULL_HISTORY_FALLBACK_COMMIT = process.env.OPOSSUM_FALLBACK_COMMIT || 'be147b6646bb0fc9cb8bdced0a8575070d0b9b80';
const SHADOW_ARCHIVES = new Set(['opossum-ride-adventure.zip']);
const OFFICIAL_BETA_ARCHIVES = new Set([
  'Beta_Edition_Of_Opossum_Ride_Adventure.zip',
  'Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip'
]);
const MIN_EXPECTED_SRC_FILES = 4800;
const FLATTENED_GEMINI_SUBSYSTEMS = [
  'src/System/AI/External/Gemini/Arenas',
  'src/System/AI/External/Gemini/Building_Blocks',
  'src/System/AI/External/Gemini/Category/Accessibility',
  'src/System/AI/External/Gemini/Ceiling',
  'src/System/AI/External/Gemini/Characters',
  'src/System/AI/External/Gemini/Doors',
  'src/System/AI/External/Gemini/Elevators',
  'src/System/AI/External/Gemini/Flooring',
  'src/System/AI/External/Gemini/Input',
  'src/System/AI/External/Gemini/Items',
  'src/System/AI/External/Gemini/Obstacles',
  'src/System/AI/External/Gemini/Ramps_and_Stairways',
  'src/System/AI/External/Gemini/Registry',
  'src/System/AI/External/Gemini/Sound',
  'src/System/AI/External/Gemini/UI',
  'src/System/AI/External/Gemini/Visuals',
  'src/System/AI/External/Gemini/Walls_and_Barriers',
  'src/System/AI/External/Gemini/Windows',
  'src/System/AI/External/Gemini/World',
  // Flattened 8 Jack Opossums (character folders retained)
  'src/Characters/Opossums/Drake_Kone_Reynolds',
  'src/Characters/Opossums/Rudy_Kone-Reynolds',
  'src/Characters/Opossums/Eugene_Rose',
  'src/Characters/Opossums/Arnold_Rose',
  'src/Characters/Opossums/Melvin_Qin',
  'src/Characters/Opossums/Safford_Chin',
  'src/Characters/Opossums/Ivan_Opossum',
  'src/Characters/Opossums/Isaac_Opossum',
  // Flattened Monkeys (character & subsystem folders retained)
  'src/Characters/Monkeys/Colt_Gray',
  'src/Characters/Monkeys/Jared_Andrews',
  'src/Characters/Monkeys/Kendra_Curtis',
  'src/Characters/Monkeys/Animations',
  'src/Characters/Monkeys/General',
  // Flattened Moose (character folders retained)
  'src/Characters/Deer/Moose/Angelica',
  'src/Characters/Deer/Moose/Balthazar',
  'src/Characters/Deer/Moose/Darrell',
  'src/Characters/Deer/Moose/Ethan',
  'src/Characters/Deer/Moose/Joseph',
  'src/Characters/Deer/Moose/Omarosa',
  'src/Characters/Deer/Moose/Payton',
  'src/Characters/Deer/Moose/Rebecca',
  'src/Characters/Deer/Moose/Susanna-Belili',
  'src/Characters/Deer/Moose/Tristan',
  'src/Characters/Deer/Moose/Wild_White',
  // Flattened System/Visuals/Animations (native .hpp/.py/.rs kernels retained)
  'src/System/Visuals/Animations'
];

function isOrphanedInsideFlattenedGemini(relPath) {
  const posixRel = relPath.replace(/\\/g, '/');
  for (const sub of FLATTENED_GEMINI_SUBSYSTEMS) {
    if (!posixRel.startsWith(sub + '/')) continue;
    const subRel = posixRel.slice(sub.length + 1);
    // Keep top-level files directly inside the flattened subsystem root (index.ts(x) and single native kernels)
    if (!subRel.includes('/')) return false;
    // Skip nested TS/TSX orphans only when the flattened parent entry already exists on disk (preserve native .hpp/.py/.rs/.md)
    if (sub === 'src/System/Visuals/Animations' && !/\.(ts|tsx|js|jsx)$/i.test(subRel)) return false;
    const hasParent =
      fs.existsSync(path.join(ROOT_DIR, sub, 'index.tsx')) ||
      fs.existsSync(path.join(ROOT_DIR, sub, 'index.ts'));
    if (hasParent) return true;
  }
  return false;
}
const SCRIPT_EXT_RE = /\.(ts|tsx|js|jsx)$/i;
const LOCK_ID = crypto.createHash('sha1').update(ROOT_DIR).digest('hex').slice(0, 12);
const LOCK_PATH = path.join(os.tmpdir(), `opossum-sentinel-${LOCK_ID}.lock`);
const LOCK_TIMEOUT_MS = 45000;
const STALE_LOCK_MS = 45000;
const SLEEP_BUF = new Int32Array(new SharedArrayBuffer(4));

function sleepMs(ms) {
  Atomics.wait(SLEEP_BUF, 0, 0, ms);
}

function normalizeGitUrl(url) {
  return String(url || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/www\./, 'https://')
    .replace(/\/+$/, '');
}

function isProcessAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return Boolean(err && err.code === 'EPERM');
  }
}

function releaseSentinelLock() {
  try {
    if (!fs.existsSync(LOCK_PATH)) return;
    const raw = fs.readFileSync(LOCK_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && parsed.pid === process.pid) {
      fs.rmSync(LOCK_PATH, { force: true });
    }
  } catch {
    // Lock already released or concurrently cleaned
  }
}

function acquireSentinelLock() {
  const deadline = Date.now() + LOCK_TIMEOUT_MS;
  let loggedWait = false;
  while (Date.now() < deadline) {
    try {
      const fd = fs.openSync(LOCK_PATH, 'wx');
      const payload = JSON.stringify({ pid: process.pid, ts: Date.now(), root: ROOT_DIR });
      fs.writeFileSync(fd, payload, 'utf8');
      fs.closeSync(fd);
      return true;
    } catch (err) {
      if (!err || err.code !== 'EEXIST') {
        throw err;
      }
      try {
        const raw = fs.readFileSync(LOCK_PATH, 'utf8');
        const info = JSON.parse(raw);
        const ageMs = Date.now() - Number(info?.ts || 0);
        if (!isProcessAlive(Number(info?.pid)) || ageMs > STALE_LOCK_MS) {
          fs.rmSync(LOCK_PATH, { force: true });
          continue;
        }
      } catch {
        // Lock file may be mid-write or concurrently removed
      }
      if (!loggedWait) {
        console.log('⏳ [Sentinel] Another boot check is running; waiting for lock...');
        loggedWait = true;
      }
      sleepMs(150);
    }
  }
  console.warn('⚠️ [Sentinel] Timed out waiting for concurrent boot lock; continuing.');
  return false;
}

console.log(`⚡ [Sentinel] Running pre-flight dev server integrity check${AUDIT_ONLY ? ' (audit mode)' : ''}...`);

// 1. Purge rogue shadow archives (.zip) across root, public/, and dist/, while preserving official Beta download bundles
function degasShadowArchives(targetDir) {
  if (!fs.existsSync(targetDir)) return;
  try {
    const entries = fs.readdirSync(targetDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(targetDir, entry.name);
      if (entry.isFile() && entry.name.endsWith('.zip')) {
        if (OFFICIAL_BETA_ARCHIVES.has(entry.name)) {
          continue;
        }
        if (SHADOW_ARCHIVES.has(entry.name.toLowerCase())) {
          if (AUDIT_ONLY) {
            console.warn(`⚠️ [Sentinel][Audit] Shadow archive present: ${path.relative(ROOT_DIR, fullPath)}`);
          } else {
            fs.rmSync(fullPath, { force: true });
            console.log(`🧹 [Sentinel] Degassed shadow archive: ${path.relative(ROOT_DIR, fullPath)}`);
          }
        }
      }
    }
  } catch (err) {
    console.warn(`⚠️ [Sentinel] Non-critical warning scanning ${targetDir}:`, err.message);
  }
}

degasShadowArchives(ROOT_DIR);
degasShadowArchives(path.join(ROOT_DIR, 'public'));
degasShadowArchives(path.join(ROOT_DIR, 'dist'));

const lowercaseDistAssets = path.join(ROOT_DIR, 'dist', 'assets');
if (fs.existsSync(lowercaseDistAssets) && fs.existsSync(path.join(ROOT_DIR, 'dist', 'Assets'))) {
  if (AUDIT_ONLY) {
    console.warn('⚠️ [Sentinel][Audit] Lowercase shadow directory present: dist/assets');
  } else {
    fs.rmSync(lowercaseDistAssets, { recursive: true, force: true });
    console.log('🧹 [Sentinel] Removed lowercase shadow directory: dist/assets');
  }
}

// 2. Detect container wake-up truncation across critical source modules
const CRITICAL_SOURCE_PATHS = [
  'src/App.tsx',
  'src/main.tsx',
  'src/index.css',
  'tsconfig.json',
  'src/Levels/index.ts',
  'src/System/UI/index.ts',
  'src/System/Engine/index.tsx',
  'src/System/Registry/index.tsx',
  'src/System/Sound/index.tsx',
  'src/System/Utilities/Drawing_Utils/index.ts',
  'src/World/1/Levels/index.ts',
  'src/System/Sound/SFX/Category/Opossum/Compact/index.tsx',
  'src/System/Sound/SFX/Category/Opossum/Elegant/Chatter/A/index.tsx',
  'src/System/Visuals/Resolution/ResolutionOpticsMath.ts',
  'src/System/Security/Sentinel/Integrity_Web.ts'
];

function findMissingCriticalPaths() {
  return CRITICAL_SOURCE_PATHS.filter((relPath) => !fs.existsSync(path.join(ROOT_DIR, relPath)));
}

function inspectSrcIntegrity() {
  const srcRoot = path.join(ROOT_DIR, 'src');
  if (!fs.existsSync(srcRoot)) {
    return { functionalFiles: 0, duplicateStems: [] };
  }

  let functionalFiles = 0;
  const duplicateStems = [];

  function walk(dir) {
    const byStem = new Map();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && entry.name !== 'AGENTS.md') {
        functionalFiles++;
        if (SCRIPT_EXT_RE.test(entry.name) && !/\.d\.ts$/i.test(entry.name)) {
          const stem = entry.name.replace(SCRIPT_EXT_RE, '');
          if (!byStem.has(stem)) byStem.set(stem, []);
          byStem.get(stem).push(entry.name);
        }
      }
    }

    for (const [stem, files] of byStem.entries()) {
      if (files.length > 1) {
        const relDir = path.relative(ROOT_DIR, dir).replace(/\\/g, '/');
        duplicateStems.push(`${relDir}/${stem}.[${files.map((f) => path.extname(f).slice(1)).join('|')}]`);
      }
    }
  }

  walk(srcRoot);
  return { functionalFiles, duplicateStems };
}

function hasShadowStemOnDisk(relPath) {
  const ext = path.extname(relPath);
  if (!SCRIPT_EXT_RE.test(ext) || /\.d\.ts$/i.test(relPath)) return false;
  const dir = path.join(ROOT_DIR, path.dirname(relPath));
  const stem = path.basename(relPath, ext);
  for (const candidateExt of ['.ts', '.tsx', '.js', '.jsx']) {
    if (candidateExt.toLowerCase() === ext.toLowerCase()) continue;
    if (fs.existsSync(path.join(dir, stem + candidateExt))) {
      return true;
    }
  }
  return false;
}

function checkoutMissingFromRef(refName, isFallbackSource) {
  const tmpIndex = path.join(ROOT_DIR, '.git', `tmp_restore_index_${process.pid}`);
  const execEnv = { ...process.env, GIT_INDEX_FILE: tmpIndex };

  try {
    if (fs.existsSync(tmpIndex)) {
      fs.unlinkSync(tmpIndex);
    }

    execFileSync('git', ['read-tree', refName], { cwd: ROOT_DIR, env: execEnv, stdio: 'pipe' });

    const treeOutput = execFileSync('git', ['ls-tree', '-r', '--name-only', '-z', refName], {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: 'pipe'
    });

    const missingPaths = treeOutput
      .split('\0')
      .filter((relPath) => {
        if (relPath.length === 0) return false;
        const lowerRel = relPath.toLowerCase();
        // Never allow recovery to override the live Sentinel script itself
        if (lowerRel === 'scripts/server-sentinel.js') return false;
        // Enforce root-only AGENTS.md policy on wake-up recovery
        if (relPath !== 'AGENTS.md' && path.posix.basename(relPath) === 'AGENTS.md') return false;
        if (SHADOW_ARCHIVES.has(path.posix.basename(lowerRel))) return false;
        if (isFallbackSource && (lowerRel.startsWith('dist/') || lowerRel.startsWith('public/assets/'))) return false;
        // Never re-introduce orphaned nested duplicates inside already-flattened Gemini subsystems
        if (isFallbackSource && isOrphanedInsideFlattenedGemini(relPath)) return false;
        if (fs.existsSync(path.join(ROOT_DIR, relPath))) return false;
        // Enforce anti-shadow stem invariant during recovery
        if (hasShadowStemOnDisk(relPath)) return false;
        return true;
      });

    const chunkSize = 1000;
    for (let i = 0; i < missingPaths.length; i += chunkSize) {
      const chunk = missingPaths.slice(i, i + chunkSize);
      execFileSync('git', ['checkout-index', '--stdin', '-z'], {
        cwd: ROOT_DIR,
        env: execEnv,
        input: chunk.join('\0') + '\0',
        maxBuffer: 64 * 1024 * 1024,
        stdio: 'pipe'
      });
    }

    return missingPaths.length;
  } finally {
    if (fs.existsSync(tmpIndex)) {
      fs.unlinkSync(tmpIndex);
    }
  }
}

function needsWorkspaceRecovery() {
  const missingCritical = findMissingCriticalPaths();
  const srcStats = inspectSrcIntegrity();
  return {
    missingCritical,
    srcStats,
    truncated: missingCritical.length > 0 || srcStats.functionalFiles < MIN_EXPECTED_SRC_FILES
  };
}

function restoreMissingFilesNonDestructively() {
  let restoredTotal = 0;
  try {
    const gitDir = path.join(ROOT_DIR, '.git');
    if (!fs.existsSync(gitDir)) {
      console.log('🔄 [Sentinel] .git directory missing after container wake-up; re-linking origin/main...');
      execFileSync('git', ['init'], { cwd: ROOT_DIR, stdio: 'pipe' });
      execFileSync('git', ['config', '--global', '--add', 'safe.directory', ROOT_DIR], { cwd: ROOT_DIR, stdio: 'pipe' });
      execFileSync('git', ['config', 'user.name', 'Fairies Dreams Fantasy'], { cwd: ROOT_DIR, stdio: 'pipe' });
      execFileSync('git', ['config', 'user.email', 'info@fairiesdreamsfantasy.com'], { cwd: ROOT_DIR, stdio: 'pipe' });
    }

    let hasOrigin = false;
    try {
      const existingUrl = execFileSync('git', ['remote', 'get-url', 'origin'], { cwd: ROOT_DIR, encoding: 'utf8', stdio: 'pipe' }).trim();
      hasOrigin = existingUrl.length > 0;
      if (hasOrigin && normalizeGitUrl(existingUrl) !== normalizeGitUrl(REPO_URL)) {
        execFileSync('git', ['remote', 'set-url', 'origin', REPO_URL], { cwd: ROOT_DIR, stdio: 'pipe' });
        console.log(`🔄 [Sentinel] Aligned origin URL to primary Beta Edition repo: ${REPO_URL}`);
      }
    } catch {
      hasOrigin = false;
    }
    if (!hasOrigin) {
      execFileSync('git', ['remote', 'add', 'origin', REPO_URL], { cwd: ROOT_DIR, stdio: 'pipe' });
    }

    execFileSync('git', ['fetch', '--depth', '1', 'origin', 'main'], {
      cwd: ROOT_DIR,
      stdio: 'pipe',
      timeout: 30000
    });

    const originSha = execFileSync('git', ['rev-parse', 'origin/main'], { cwd: ROOT_DIR, encoding: 'utf8', stdio: 'pipe' }).trim();
    execFileSync('git', ['update-ref', 'refs/heads/main', originSha], { cwd: ROOT_DIR, stdio: 'pipe' });
    execFileSync('git', ['symbolic-ref', 'HEAD', 'refs/heads/main'], { cwd: ROOT_DIR, stdio: 'pipe' });

    const restoredFromOrigin = checkoutMissingFromRef('origin/main', false);
    if (restoredFromOrigin > 0) {
      console.log(`🛡️ [Sentinel] Non-destructively restored ${restoredFromOrigin} missing file(s) from origin/main (existing local edits preserved).`);
      restoredTotal += restoredFromOrigin;
    }

    // Check whether origin/main satisfied both critical paths and source floor; if truncated,
    // recover strictly from the full historical snapshot inside the SAME connected repository (never a foreign repo).
    const postOrigin = needsWorkspaceRecovery();
    if (postOrigin.truncated) {
      const shortSha = FULL_HISTORY_FALLBACK_COMMIT.slice(0, 8);
      console.warn(
        `🔄 [Sentinel] origin/main is incomplete (missingCritical=${postOrigin.missingCritical.length}, srcFiles=${postOrigin.srcStats.functionalFiles}/${MIN_EXPECTED_SRC_FILES}); recovering missing files from same-repo commit ${shortSha}...`
      );
      let hasCommitLocally = false;
      try {
        execFileSync('git', ['cat-file', '-e', `${FULL_HISTORY_FALLBACK_COMMIT}^{commit}`], { cwd: ROOT_DIR, stdio: 'pipe' });
        hasCommitLocally = true;
      } catch {
        hasCommitLocally = false;
      }
      if (!hasCommitLocally) {
        execFileSync('git', ['fetch', '--depth', '1', 'origin', FULL_HISTORY_FALLBACK_COMMIT], {
          cwd: ROOT_DIR,
          stdio: 'pipe',
          timeout: 60000
        });
      }
      const fallbackRef = hasCommitLocally ? FULL_HISTORY_FALLBACK_COMMIT : 'FETCH_HEAD';
      const restoredFromSnapshot = checkoutMissingFromRef(fallbackRef, true);
      if (restoredFromSnapshot > 0) {
        console.log(`🛡️ [Sentinel] Non-destructively restored ${restoredFromSnapshot} missing file(s) from same-repo snapshot ${shortSha} (Sentinel and existing local edits preserved).`);
        restoredTotal += restoredFromSnapshot;
      }
    }

    return restoredTotal;
  } catch (err) {
    console.error('❌ [Sentinel] Failed to restore truncated workspace files:', err.message);
    return restoredTotal;
  }
}

let healedCount = 0;
const initialCheck = needsWorkspaceRecovery();
if (initialCheck.truncated) {
  if (AUDIT_ONLY) {
    console.warn(
      `🚨 [Sentinel][Audit] Truncation detected (missingCritical=${initialCheck.missingCritical.length}, srcFiles=${initialCheck.srcStats.functionalFiles}/${MIN_EXPECTED_SRC_FILES}).`
    );
  } else {
    const onSignal = () => {
      releaseSentinelLock();
      process.exit(130);
    };
    process.once('SIGINT', onSignal);
    process.once('SIGTERM', onSignal);

    const lockAcquired = acquireSentinelLock();
    try {
      const lockedCheck = needsWorkspaceRecovery();
      if (lockedCheck.truncated) {
        console.warn(
          `🚨 [Sentinel] Workspace truncation detected (missingCritical=${lockedCheck.missingCritical.length}: ${lockedCheck.missingCritical.slice(0, 5).join(', ')}${lockedCheck.missingCritical.length > 5 ? '...' : ''}; srcFiles=${lockedCheck.srcStats.functionalFiles}/${MIN_EXPECTED_SRC_FILES})`
        );
        healedCount += restoreMissingFilesNonDestructively();
      } else {
        console.log('🛡️ [Sentinel] Concurrent boot already restored workspace files.');
      }
    } finally {
      process.off('SIGINT', onSignal);
      process.off('SIGTERM', onSignal);
      if (lockAcquired) {
        releaseSentinelLock();
      }
    }
  }
}

// 3. Self-healing integrity check for core application bootstrap files
const ESSENTIAL_FILES = [
  {
    path: path.join(ROOT_DIR, 'src', 'main.tsx'),
    template: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`
  },
  {
    path: path.join(ROOT_DIR, 'src', 'index.css'),
    template: `@import "tailwindcss";

:root {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color-scheme: dark;
  color: rgba(255, 255, 255, 0.95);
  background-color: #000000;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* {
  box-sizing: border-box;
}

html,
body,
#root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  min-height: 100vh;
  min-height: 100dvh;
}
`
  },
  {
    path: path.join(ROOT_DIR, 'vite.config.ts'),
    template: `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./",
  publicDir: "public",
  define: {
    __OPOSSUM_AD_FREE_BUILD__: JSON.stringify(process.env.VITE_AD_FREE === "true")
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ["react", "react-dom"]
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
    allowedHosts: true,
    hmr: false
  },
  optimizeDeps: {
    entries: ["index.html"],
    include: [
      "react",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "react-dom",
      "react-dom/client",
      "motion",
      "lucide-react",
      "@google/genai",
      "qrcode"
    ],
    holdUntilCrawlEnd: true
  },
  build: {
    outDir: "dist",
    assetsDir: "Assets",
    emptyOutDir: true,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        entryFileNames: "Assets/JS/[name].js",
        chunkFileNames: "Assets/JS/[name].js",
        assetFileNames: (assetInfo) => {
          const assetName = (assetInfo.names && assetInfo.names[0]) || assetInfo.name || "";
          if (/\\.css$/i.test(assetName)) {
            return "Assets/CSS/[name].[ext]";
          }
          if (/\\.(png|jpe?g|gif|svg|webp|ico|avif)$/i.test(assetName)) {
            return "Assets/Images/[name].[ext]";
          }
          if (/\\.(mp3|wav|ogg|m4a|flac)$/i.test(assetName)) {
            return "Assets/Audio/[name].[ext]";
          }
          if (/\\.(woff2?|ttf|otf|eot)$/i.test(assetName)) {
            return "Assets/Fonts/[name].[ext]";
          }
          return "Assets/[name].[ext]";
        },
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          if (id.includes('src/System/Registry')) {
            return 'registry';
          }
        }
      }
    }
  }
});
`
  },
  {
    path: path.join(ROOT_DIR, 'tsconfig.json'),
    template: `{
  "compilerOptions": {
    "target": "ESNext",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ESNext"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": false,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist", "Dump", "Good_Code_Memory_Box"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
`
  }
];

for (const item of ESSENTIAL_FILES) {
  if (!fs.existsSync(item.path)) {
    if (AUDIT_ONLY) {
      console.warn(`⚠️ [Sentinel][Audit] Missing essential bootstrap file: ${path.relative(ROOT_DIR, item.path)}`);
      continue;
    }
    fs.mkdirSync(path.dirname(item.path), { recursive: true });
    fs.writeFileSync(item.path, item.template, 'utf8');
    console.log(`🛡️ [Sentinel] Self-healed missing file: ${path.relative(ROOT_DIR, item.path)}`);
    healedCount++;
  }
}

// 4. Verify Version Synchronization
if (!AUDIT_ONLY) {
  try {
    const versionPath = path.join(ROOT_DIR, 'VERSION.txt');
    if (fs.existsSync(versionPath)) {
      const v = fs.readFileSync(versionPath, 'utf8').trim();
      const publicV = path.join(ROOT_DIR, 'public', 'VERSION.txt');
      if (fs.existsSync(publicV)) {
        const pv = fs.readFileSync(publicV, 'utf8').trim();
        if (pv !== v) {
          fs.writeFileSync(publicV, v, 'utf8');
          console.log(`🔄 [Sentinel] Synchronized public/VERSION.txt to ${v}`);
        }
      }
    }
  } catch (e) {
    console.warn('⚠️ [Sentinel] Version check notice:', e.message);
  }
}

// 5. Final integrity assertion so truncation or shadow stems are never silently masked
const finalCheck = needsWorkspaceRecovery();
const criticalPassed = CRITICAL_SOURCE_PATHS.length - finalCheck.missingCritical.length;
const metricsSummary = `criticalPaths=${criticalPassed}/${CRITICAL_SOURCE_PATHS.length}, srcFiles=${finalCheck.srcStats.functionalFiles}/${MIN_EXPECTED_SRC_FILES}, duplicateStems=${finalCheck.srcStats.duplicateStems.length}`;

if (finalCheck.srcStats.duplicateStems.length > 0) {
  console.warn(
    `⚠️ [Sentinel] Anti-shadow diagnostic detected ${finalCheck.srcStats.duplicateStems.length} duplicate extension stem(s): ${finalCheck.srcStats.duplicateStems.slice(0, 10).join(', ')}`
  );
}

if (finalCheck.missingCritical.length > 0) {
  console.error(`❌ [Sentinel] Truncation remains unresolved (${metricsSummary}): missing ${finalCheck.missingCritical.join(', ')}`);
  process.exit(1);
}

if (finalCheck.srcStats.functionalFiles < MIN_EXPECTED_SRC_FILES) {
  console.warn(`⚠️ [Sentinel] Source count below expected baseline (${metricsSummary}).`);
  if (AUDIT_ONLY) {
    process.exit(1);
  }
}

if (AUDIT_ONLY) {
  console.log(`✅ [Sentinel][Audit] Integrity verified (${metricsSummary}).`);
} else if (healedCount === 0) {
  console.log(`✅ [Sentinel] Dev server integrity 100% verified (${metricsSummary}). Launching Vite...`);
} else {
  console.log(`✅ [Sentinel] Dev server restored (${healedCount} items healed; ${metricsSummary}). Launching Vite...`);
}
