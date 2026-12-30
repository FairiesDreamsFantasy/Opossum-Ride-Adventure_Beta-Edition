/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Pre-Flight Boot Sentinel
 * Scientific degassing & self-healing engine for development server lifecycle.
 * Inspired by controlled degassing columns (Lake Nyos safety principles).
 */

import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const ROOT_DIR = process.cwd();
const REPO_URL = 'https://github.com/FairiesDreamsFantasy/Opossum-Ride-Adventure_Beta-Edition.git';
const UPSTREAM_FALLBACK_URL = 'https://github.com/FairiesDreamsFantasy/Opossum-Ride-Adventure.git';
const SHADOW_ARCHIVES = new Set(['opossum-ride-adventure.zip']);
const OFFICIAL_BETA_ARCHIVES = new Set([
  'Beta_Edition_Of_Opossum_Ride_Adventure.zip',
  'Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip'
]);

console.log('⚡ [Sentinel] Running pre-flight dev server integrity check...');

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
          fs.rmSync(fullPath, { force: true });
          console.log(`🧹 [Sentinel] Degassed shadow archive: ${path.relative(ROOT_DIR, fullPath)}`);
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
  fs.rmSync(lowercaseDistAssets, { recursive: true, force: true });
  console.log('🧹 [Sentinel] Removed lowercase shadow directory: dist/assets');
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

function checkoutMissingFromRef(refName, useTempIndex) {
  const tmpIndex = path.join(ROOT_DIR, '.git', 'tmp_restore_index');
  const execEnv = useTempIndex ? { ...process.env, GIT_INDEX_FILE: tmpIndex } : process.env;

  try {
    if (useTempIndex && fs.existsSync(tmpIndex)) {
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
        if (relPath !== 'AGENTS.md' && path.posix.basename(relPath) === 'AGENTS.md') return false;
        if (SHADOW_ARCHIVES.has(relPath)) return false;
        if (useTempIndex && (relPath.startsWith('dist/') || relPath.startsWith('public/assets/'))) return false;
        return !fs.existsSync(path.join(ROOT_DIR, relPath));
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
    if (useTempIndex && fs.existsSync(tmpIndex)) {
      fs.unlinkSync(tmpIndex);
    }
  }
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
      if (existingUrl !== REPO_URL) {
        execFileSync('git', ['remote', 'set-url', 'origin', REPO_URL], { cwd: ROOT_DIR, stdio: 'pipe' });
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

    // Fallback to upstream canonical repository if origin/main itself had a truncated tree
    if (findMissingCriticalPaths().length > 0) {
      console.warn('🔄 [Sentinel] origin/main is missing critical source paths; fetching full upstream tree non-destructively...');
      execFileSync('git', ['fetch', '--depth', '1', UPSTREAM_FALLBACK_URL, 'main'], {
        cwd: ROOT_DIR,
        stdio: 'pipe',
        timeout: 60000
      });
      const restoredFromUpstream = checkoutMissingFromRef('FETCH_HEAD', true);
      if (restoredFromUpstream > 0) {
        console.log(`🛡️ [Sentinel] Non-destructively restored ${restoredFromUpstream} missing file(s) from upstream source (existing local edits preserved).`);
        restoredTotal += restoredFromUpstream;
      }
    }

    return restoredTotal;
  } catch (err) {
    console.error('❌ [Sentinel] Failed to restore truncated workspace files:', err.message);
    return restoredTotal;
  }
}

let healedCount = 0;
const initialMissingCritical = findMissingCriticalPaths();
if (initialMissingCritical.length > 0) {
  console.warn(`🚨 [Sentinel] Workspace truncation detected (${initialMissingCritical.length} critical path(s) missing: ${initialMissingCritical.slice(0, 5).join(', ')}...)`);
  healedCount += restoreMissingFilesNonDestructively();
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
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": false,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src", "sync-build-assets.js", "scripts"]
}
`
  }
];

for (const item of ESSENTIAL_FILES) {
  if (!fs.existsSync(item.path)) {
    fs.mkdirSync(path.dirname(item.path), { recursive: true });
    fs.writeFileSync(item.path, item.template, 'utf8');
    console.log(`🛡️ [Sentinel] Self-healed missing file: ${path.relative(ROOT_DIR, item.path)}`);
    healedCount++;
  }
}

// 4. Verify Version Synchronization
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

// 5. Final integrity assertion so truncation is never silently masked
const remainingMissing = findMissingCriticalPaths();
if (remainingMissing.length > 0) {
  console.error(`❌ [Sentinel] Truncation remains unresolved (${remainingMissing.length} critical path(s) still missing): ${remainingMissing.join(', ')}`);
  process.exit(1);
}

if (healedCount === 0) {
  console.log('✅ [Sentinel] Dev server integrity 100% verified. Launching Vite...');
} else {
  console.log(`✅ [Sentinel] Dev server restored (${healedCount} items healed). Launching Vite...`);
}
