/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure (Beta Edition) - Bundle & Ad-Free Source Packager
 * Generates:
 *  1. dist/Beta_Edition_Of_Opossum_Ride_Adventure.zip
 *     Ready-to-play offline bundle compiled with VITE_AD_FREE=true (zero interstitial ads inside).
 *  2. dist/Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip
 *     Complete source code archive stripped of Fairies Dreams & Fantasy ad units so testers
 *     can insert their own ad code of choice and compile on their own servers.
 */

import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { execFileSync } from 'child_process';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const READY_BUNDLE_ZIP = 'Beta_Edition_Of_Opossum_Ride_Adventure.zip';
const READY_BUNDLE_ROOT = 'Beta_Edition_Of_Opossum_Ride_Adventure';
const AD_FREE_SOURCE_ZIP = 'Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip';
const AD_FREE_SOURCE_ROOT = 'Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source';

const AD_FREE_INTERSTITIAL_TEMPLATE = `/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Tester Ad-Slot Template (Ad-Free Source Package)
 * Fairies Dreams & Fantasy personal ad units have been removed from this package.
 * Testers may place their own ad code of choice inside this component or compile
 * with VITE_AD_FREE=true for a completely ad-free build.
 */

import React, { useEffect } from "react";

interface InterstitialAdProps {
  onAdComplete: () => void;
}

export const InterstitialAd: React.FC<InterstitialAdProps> = ({ onAdComplete }) => {
  useEffect(() => {
    // Insert custom tester ad initialization logic here if desired.
    // By default in the ad-free tester package, continue directly to gameplay.
    onAdComplete();
  }, [onAdComplete]);

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono flex items-center justify-center p-6">
      <p className="text-sm uppercase tracking-wider">Starting Beta Edition Of Opossum Ride Adventure...</p>
    </div>
  );
};
`;

// Precompute IEEE 802.3 CRC-32 lookup table
const CRC32_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC32_TABLE[i] = c >>> 0;
}

function crc32(buffer) {
  let crc = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) {
    crc = CRC32_TABLE[(crc ^ buffer[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function getDosDateTime(date) {
  const year = Math.max(1980, date.getFullYear());
  const dosTime =
    ((date.getHours() & 0x1f) << 11) |
    ((date.getMinutes() & 0x3f) << 5) |
    ((date.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((year - 1980) & 0x7f) << 9) |
    (((date.getMonth() + 1) & 0x0f) << 5) |
    (date.getDate() & 0x1f);
  return { dosTime, dosDate };
}

/**
 * Pure Node.js ZIP archive builder (PKZIP 2.0 compatible, DEFLATE level 6, UTF-8 filenames)
 */
function writeZipArchive(outputPath, entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.zipPath, 'utf8');
    const rawData = entry.data;
    const compressedData = zlib.deflateRawSync(rawData, { level: 6 });
    const useStore = compressedData.length >= rawData.length;
    const method = useStore ? 0 : 8;
    const payload = useStore ? rawData : compressedData;
    const checksum = crc32(rawData);
    const { dosTime, dosDate } = getDosDateTime(entry.mtime || new Date());

    // Local File Header (30 bytes + filename)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4); // version needed
    localHeader.writeUInt16LE(0x0800, 6); // UTF-8 filename flag
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(checksum, 14);
    localHeader.writeUInt32LE(payload.length, 18);
    localHeader.writeUInt32LE(rawData.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28); // extra len

    localParts.push(localHeader, nameBuf, payload);

    // Central Directory File Header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4); // version made by
    centralHeader.writeUInt16LE(20, 6); // version needed
    centralHeader.writeUInt16LE(0x0800, 8); // UTF-8 filename flag
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(checksum, 16);
    centralHeader.writeUInt32LE(payload.length, 20);
    centralHeader.writeUInt32LE(rawData.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30); // extra len
    centralHeader.writeUInt16LE(0, 32); // comment len
    centralHeader.writeUInt16LE(0, 34); // disk start
    centralHeader.writeUInt16LE(0, 36); // internal attrs
    centralHeader.writeUInt32LE(0, 38); // external attrs
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + payload.length;
  }

  const centralDirectory = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDirectory.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, Buffer.concat([...localParts, centralDirectory, eocd]));
}

function collectFiles(baseDir, zipRoot, options = {}) {
  const { excludeTopDirs = new Set(), excludeExtensions = new Set(), overrideFiles = new Map() } = options;
  const collected = [];

  function walk(currentDir, relPrefix) {
    const dirEntries = fs.readdirSync(currentDir, { withFileTypes: true });
    dirEntries.sort((a, b) => a.name.localeCompare(b.name));

    for (const entry of dirEntries) {
      const relPath = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
      const fullPath = path.join(currentDir, entry.name);

      if (entry.isDirectory()) {
        if (relPrefix === '' && excludeTopDirs.has(entry.name)) continue;
        if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '.vite') continue;
        walk(fullPath, relPath);
      } else if (entry.isFile()) {
        if (excludeExtensions.has(path.extname(entry.name).toLowerCase())) continue;
        const stat = fs.statSync(fullPath);
        const overrideContent = overrideFiles.get(relPath);
        const data = overrideContent !== undefined ? Buffer.from(overrideContent, 'utf8') : fs.readFileSync(fullPath);
        collected.push({
          zipPath: `${zipRoot}/${relPath}`,
          data,
          mtime: stat.mtime
        });
      }
    }
  }

  walk(baseDir, '');
  return collected;
}

function runCommand(cmd, args, extraEnv = {}) {
  execFileSync(cmd, args, {
    cwd: ROOT_DIR,
    stdio: 'inherit',
    env: { ...process.env, ...extraEnv }
  });
}

function runViteBuild(adFree) {
  const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const nodeCmd = process.execPath;
  runCommand(npxCmd, ['vite', 'build'], { VITE_AD_FREE: adFree ? 'true' : 'false' });
  runCommand(nodeCmd, ['sync-build-assets.js']);
}

const tempArchiveDir = path.join(ROOT_DIR, '.tmp_beta_archives');
fs.rmSync(tempArchiveDir, { recursive: true, force: true });
fs.mkdirSync(tempArchiveDir, { recursive: true });

try {
  console.log('📦 [Beta Packager] 1/4 Compiling Ready-To-Play Ad-Free Offline Bundle (VITE_AD_FREE=true)...');
  runViteBuild(true);

  const readyEntries = collectFiles(DIST_DIR, READY_BUNDLE_ROOT, {
    excludeExtensions: new Set(['.zip'])
  });
  const readyZipTmpPath = path.join(tempArchiveDir, READY_BUNDLE_ZIP);
  writeZipArchive(readyZipTmpPath, readyEntries);
  console.log(`✅ [Beta Packager] Created ${READY_BUNDLE_ZIP} (${readyEntries.length} files, ad-free offline build).`);

  console.log('📦 [Beta Packager] 2/4 Packaging Ad-Free Tester Source Code Archive...');
  const sourceOverrides = new Map([
    ['src/System/UI/Ads/Interstitial/index.tsx', AD_FREE_INTERSTITIAL_TEMPLATE]
  ]);
  const sourceEntries = collectFiles(ROOT_DIR, AD_FREE_SOURCE_ROOT, {
    excludeTopDirs: new Set(['.git', 'node_modules', 'dist', '.vite', '.aistudio', '.tmp_beta_archives', 'tmp', 'Dump', 'Good_Code_Memory_Box']),
    excludeExtensions: new Set(['.zip']),
    overrideFiles: sourceOverrides
  });
  const sourceZipTmpPath = path.join(tempArchiveDir, AD_FREE_SOURCE_ZIP);
  writeZipArchive(sourceZipTmpPath, sourceEntries);
  console.log(`✅ [Beta Packager] Created ${AD_FREE_SOURCE_ZIP} (${sourceEntries.length} files, personal ad units removed).`);

  console.log('📦 [Beta Packager] 3/4 Compiling Live Beta Production Bundle for Beta/...');
  runViteBuild(false);

  console.log('📦 [Beta Packager] 4/4 Copying Download Bundles into dist/...');
  fs.copyFileSync(readyZipTmpPath, path.join(DIST_DIR, READY_BUNDLE_ZIP));
  fs.copyFileSync(sourceZipTmpPath, path.join(DIST_DIR, AD_FREE_SOURCE_ZIP));

  console.log('✅ [Beta Packager] All Beta Edition bundles verified in dist/:');
  console.log(`   - dist/${READY_BUNDLE_ZIP}`);
  console.log(`   - dist/${AD_FREE_SOURCE_ZIP}`);
} finally {
  fs.rmSync(tempArchiveDir, { recursive: true, force: true });
}
