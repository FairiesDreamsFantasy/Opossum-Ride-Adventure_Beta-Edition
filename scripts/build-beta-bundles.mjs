/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure (Beta Edition) - Bundle & Ad-Free Source Packager
 * Generates & verifies:
 *  1. dist/Beta_Edition_Of_Opossum_Ride_Adventure.zip
 *     Ready-to-play offline bundle compiled with VITE_AD_FREE=true (zero interstitial ads inside).
 *  2. dist/Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip
 *     Complete source code archive stripped of Fairies Dreams & Fantasy ad units so testers
 *     can insert their own ad code of choice and compile on their own servers.
 *  3. dist/.beta-bundles-manifest.json
 *     Integrity manifest (size, sha256, entryCount, sourceFingerprint) so server.ts never
 *     serves stale or corrupted archives.
 */

import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import crypto from 'crypto';
import { execFileSync } from 'child_process';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const READY_BUNDLE_ZIP = 'Beta_Edition_Of_Opossum_Ride_Adventure.zip';
const READY_BUNDLE_ROOT = 'Beta_Edition_Of_Opossum_Ride_Adventure';
const AD_FREE_SOURCE_ZIP = 'Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip';
const AD_FREE_SOURCE_ROOT = 'Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source';
const MANIFEST_PATH = path.join(DIST_DIR, '.beta-bundles-manifest.json');

const ARGS = new Set(process.argv.slice(2));
const READY_ONLY = ARGS.has('--ready-only');
const SOURCE_ONLY = ARGS.has('--source-only');
const SKIP_LIVE_BUILD = ARGS.has('--skip-live-build') || READY_ONLY || SOURCE_ONLY;

const SOURCE_EXCLUDE_TOP_DIRS = new Set([
  '.git',
  'node_modules',
  'dist',
  '.vite',
  '.aistudio',
  '.tmp_beta_archives',
  'tmp',
  'Dump',
  'Good_Code_Memory_Box'
]);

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
    <div className="min-h-dvh bg-black text-green-400 font-mono flex items-center justify-center p-6">
      <p className="text-sm font-semibold">Starting Beta Edition Of Opossum Ride Adventure...</p>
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

function sha256File(filePath) {
  const hash = crypto.createHash('sha256');
  const fd = fs.openSync(filePath, 'r');
  try {
    const chunk = Buffer.allocUnsafe(64 * 1024);
    while (true) {
      const bytesRead = fs.readSync(fd, chunk, 0, chunk.length, null);
      if (bytesRead === 0) break;
      hash.update(bytesRead === chunk.length ? chunk : chunk.subarray(0, bytesRead));
    }
  } finally {
    fs.closeSync(fd);
  }
  return hash.digest('hex');
}

function getDosDateTime(date) {
  const validDate = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();
  const year = Math.min(2107, Math.max(1980, validDate.getFullYear()));
  const dosTime =
    ((validDate.getHours() & 0x1f) << 11) |
    ((validDate.getMinutes() & 0x3f) << 5) |
    ((validDate.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((year - 1980) & 0x7f) << 9) |
    (((validDate.getMonth() + 1) & 0x0f) << 5) |
    (validDate.getDate() & 0x1f);
  return { dosTime, dosDate };
}

function isExcludedSourceFile(relPath, fileName) {
  const lowerName = fileName.toLowerCase();
  if (lowerName === '.env' || (lowerName.startsWith('.env.') && lowerName !== '.env.example')) {
    return true;
  }
  if (lowerName === '.ds_store' || lowerName === 'thumbs.db') {
    return true;
  }
  if (relPath.startsWith('scripts/') && lowerName.endsWith('.log')) {
    return true;
  }
  return false;
}

/**
 * Computes a deterministic fingerprint over all packager-relevant source metadata
 * so the server knows immediately whenever any file is added, removed, or modified.
 */
export function computeSourceFingerprint() {
  const hash = crypto.createHash('sha256');
  const lines = [];

  function walk(currentDir, relPrefix) {
    let entries;
    try {
      entries = fs.readdirSync(currentDir, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

    for (const entry of entries) {
      const relPath = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        if (relPrefix === '' && SOURCE_EXCLUDE_TOP_DIRS.has(entry.name)) continue;
        if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '.vite') continue;
        if (entry.name.startsWith('.tmp_beta_')) continue;
        walk(fullPath, relPath);
      } else if (entry.isFile()) {
        if (path.extname(entry.name).toLowerCase() === '.zip') continue;
        if (isExcludedSourceFile(relPath, entry.name)) continue;
        try {
          const stat = fs.statSync(fullPath);
          lines.push(`${relPath}|${stat.size}|${Math.trunc(stat.mtimeMs)}`);
        } catch {
          // Skip transient files
        }
      }
    }
  }

  walk(ROOT_DIR, '');
  hash.update(lines.join('\n'));
  return hash.digest('hex');
}

/**
 * Streaming PKZIP 2.0 archive writer (DEFLATE level 6, UTF-8 filenames, POSIX file mode, atomic rename)
 */
function writeZipArchive(outputPath, entries) {
  if (entries.length >= 0xffff) {
    throw new Error(`Too many ZIP entries (${entries.length}); ZIP64 required.`);
  }

  const seenPaths = new Set();
  const tmpPath = `${outputPath}.tmp-${process.pid}`;
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  const centralParts = [];
  let offset = 0;
  const fd = fs.openSync(tmpPath, 'w');

  try {
    for (const entry of entries) {
      const normalizedZipPath = entry.zipPath.replace(/\\/g, '/').replace(/^\/+/, '');
      if (seenPaths.has(normalizedZipPath)) {
        throw new Error(`Duplicate ZIP entry path detected: ${normalizedZipPath}`);
      }
      seenPaths.add(normalizedZipPath);

      const nameBuf = Buffer.from(normalizedZipPath, 'utf8');
      const rawData = entry.data;
      const compressedData = zlib.deflateRawSync(rawData, { level: 6 });
      const useStore = compressedData.length >= rawData.length;
      const method = useStore ? 0 : 8;
      const payload = useStore ? rawData : compressedData;
      const checksum = crc32(rawData);
      const { dosTime, dosDate } = getDosDateTime(entry.mtime);

      if (offset > 0xffffffff || rawData.length > 0xffffffff || payload.length > 0xffffffff) {
        throw new Error(`ZIP32 size limit exceeded on entry ${normalizedZipPath}`);
      }

      // Local File Header (30 bytes + filename)
      const localHeader = Buffer.alloc(30);
      localHeader.writeUInt32LE(0x04034b50, 0);
      localHeader.writeUInt16LE(20, 4); // version needed (2.0)
      localHeader.writeUInt16LE(0x0800, 6); // UTF-8 filename flag
      localHeader.writeUInt16LE(method, 8);
      localHeader.writeUInt16LE(dosTime, 10);
      localHeader.writeUInt16LE(dosDate, 12);
      localHeader.writeUInt32LE(checksum, 14);
      localHeader.writeUInt32LE(payload.length, 18);
      localHeader.writeUInt32LE(rawData.length, 22);
      localHeader.writeUInt16LE(nameBuf.length, 26);
      localHeader.writeUInt16LE(0, 28); // extra len

      fs.writeSync(fd, localHeader);
      fs.writeSync(fd, nameBuf);
      if (payload.length > 0) {
        fs.writeSync(fd, payload);
      }

      // Central Directory File Header (46 bytes + filename)
      const centralHeader = Buffer.alloc(46);
      centralHeader.writeUInt32LE(0x02014b50, 0);
      centralHeader.writeUInt16LE(0x0314, 4); // version made by: Unix (3), PKZIP 2.0 (20)
      centralHeader.writeUInt16LE(20, 6); // version needed (2.0)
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
      centralHeader.writeUInt32LE((0o100644 << 16) >>> 0, 38); // POSIX regular file rw-r--r--
      centralHeader.writeUInt32LE(offset, 42);

      centralParts.push(centralHeader, nameBuf);
      offset += localHeader.length + nameBuf.length + payload.length;
    }

    const centralDirectory = Buffer.concat(centralParts);
    if (offset > 0xffffffff || centralDirectory.length > 0xffffffff) {
      throw new Error('ZIP32 central directory limit exceeded.');
    }

    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054b50, 0);
    eocd.writeUInt16LE(0, 4); // disk number
    eocd.writeUInt16LE(0, 6); // cd start disk
    eocd.writeUInt16LE(entries.length, 8);
    eocd.writeUInt16LE(entries.length, 10);
    eocd.writeUInt32LE(centralDirectory.length, 12);
    eocd.writeUInt32LE(offset, 16);
    eocd.writeUInt16LE(0, 20); // comment len

    fs.writeSync(fd, centralDirectory);
    fs.writeSync(fd, eocd);
    fs.fsyncSync(fd);
  } catch (err) {
    fs.closeSync(fd);
    fs.rmSync(tmpPath, { force: true });
    throw err;
  }

  fs.closeSync(fd);
  verifyZipArchive(tmpPath, entries.length);
  fs.renameSync(tmpPath, outputPath);
}

/**
 * Pure Node.js structural & CRC-32 integrity verification of a generated ZIP archive.
 */
function verifyZipArchive(zipPath, expectedEntries) {
  const buf = fs.readFileSync(zipPath);
  if (buf.length < 22) {
    throw new Error(`ZIP verification failed: ${zipPath} is truncated (${buf.length} bytes).`);
  }

  // Locate EOCD signature at end of archive
  const minPos = Math.max(0, buf.length - 65557);
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= minPos; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error(`ZIP verification failed: missing EOCD record in ${zipPath}.`);
  }

  const totalEntries = buf.readUInt16LE(eocdOffset + 10);
  const cdSize = buf.readUInt32LE(eocdOffset + 12);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);

  if (expectedEntries !== undefined && totalEntries !== expectedEntries) {
    throw new Error(`ZIP verification failed: expected ${expectedEntries} entries, found ${totalEntries}.`);
  }
  if (cdOffset + cdSize > eocdOffset) {
    throw new Error(`ZIP verification failed: invalid central directory bounds in ${zipPath}.`);
  }

  let ptr = cdOffset;
  for (let i = 0; i < totalEntries; i++) {
    if (ptr + 46 > buf.length || buf.readUInt32LE(ptr) !== 0x02014b50) {
      throw new Error(`ZIP verification failed: bad central directory header at entry ${i}.`);
    }
    const method = buf.readUInt16LE(ptr + 10);
    const expectedCrc = buf.readUInt32LE(ptr + 16);
    const compSize = buf.readUInt32LE(ptr + 20);
    const uncompSize = buf.readUInt32LE(ptr + 24);
    const nameLen = buf.readUInt16LE(ptr + 28);
    const extraLen = buf.readUInt16LE(ptr + 30);
    const commentLen = buf.readUInt16LE(ptr + 32);
    const localOffset = buf.readUInt32LE(ptr + 42);
    const name = buf.subarray(ptr + 46, ptr + 46 + nameLen).toString('utf8');

    if (localOffset + 30 > buf.length || buf.readUInt32LE(localOffset) !== 0x04034b50) {
      throw new Error(`ZIP verification failed: bad local header for ${name}.`);
    }
    const lNameLen = buf.readUInt16LE(localOffset + 26);
    const lExtraLen = buf.readUInt16LE(localOffset + 28);
    const dataStart = localOffset + 30 + lNameLen + lExtraLen;
    const dataEnd = dataStart + compSize;
    if (dataEnd > cdOffset) {
      throw new Error(`ZIP verification failed: entry payload out of bounds for ${name}.`);
    }

    const compressed = buf.subarray(dataStart, dataEnd);
    const raw = method === 0 ? compressed : method === 8 ? zlib.inflateRawSync(compressed) : null;
    if (raw === null) {
      throw new Error(`ZIP verification failed: unsupported compression method ${method} for ${name}.`);
    }
    if (raw.length !== uncompSize) {
      throw new Error(`ZIP verification failed: size mismatch for ${name} (${raw.length} !== ${uncompSize}).`);
    }
    const actualCrc = crc32(raw);
    if (actualCrc !== expectedCrc) {
      throw new Error(`ZIP verification failed: CRC-32 mismatch for ${name}.`);
    }

    ptr += 46 + nameLen + extraLen + commentLen;
  }
}

function collectFiles(baseDir, zipRoot, options = {}) {
  const {
    excludeTopDirs = new Set(),
    excludeExtensions = new Set(),
    overrideFiles = new Map(),
    filterSecrets = false
  } = options;
  const collected = [];

  function walk(currentDir, relPrefix) {
    const dirEntries = fs.readdirSync(currentDir, { withFileTypes: true });
    dirEntries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

    for (const entry of dirEntries) {
      const relPath = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
      const fullPath = path.join(currentDir, entry.name);

      if (entry.isDirectory()) {
        if (relPrefix === '' && excludeTopDirs.has(entry.name)) continue;
        if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '.vite') continue;
        if (entry.name.startsWith('.tmp_beta_')) continue;
        walk(fullPath, relPath);
      } else if (entry.isFile()) {
        if (excludeExtensions.has(path.extname(entry.name).toLowerCase())) continue;
        if (filterSecrets && isExcludedSourceFile(relPath, entry.name)) continue;
        if (relPath === '.beta-bundles-manifest.json') continue;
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

function runViteBuild(adFree, outDir) {
  const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const nodeCmd = process.execPath;
  const viteArgs = ['vite', 'build'];
  if (outDir) {
    viteArgs.push('--outDir', outDir);
  }
  runCommand(npxCmd, viteArgs, { VITE_AD_FREE: adFree ? 'true' : 'false' });
  runCommand(nodeCmd, ['sync-build-assets.js'], outDir ? { BUILD_OUT_DIR: outDir } : {});
}

function readExistingManifest() {
  try {
    if (fs.existsSync(MANIFEST_PATH)) {
      return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    }
  } catch {
    // Regenerate fresh manifest on parse error
  }
  return {};
}

function writeManifestAtomic(manifest) {
  const tmpManifest = `${MANIFEST_PATH}.tmp-${process.pid}`;
  fs.mkdirSync(DIST_DIR, { recursive: true });
  fs.writeFileSync(tmpManifest, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  fs.renameSync(tmpManifest, MANIFEST_PATH);
}

function promoteZipAtomic(srcTmpPath, destPath) {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  const staged = `${destPath}.tmp-${process.pid}`;
  fs.copyFileSync(srcTmpPath, staged);
  fs.renameSync(staged, destPath);
}

function main() {
  const tempArchiveDir = path.join(ROOT_DIR, `.tmp_beta_archives_${process.pid}`);
  fs.rmSync(tempArchiveDir, { recursive: true, force: true });
  fs.mkdirSync(tempArchiveDir, { recursive: true });

  const sourceFingerprint = computeSourceFingerprint();
  const currentVersion = fs.existsSync(path.join(ROOT_DIR, 'VERSION.txt'))
    ? fs.readFileSync(path.join(ROOT_DIR, 'VERSION.txt'), 'utf8').trim()
    : '0.1.2 Beta';

  const manifest = {
    ...readExistingManifest(),
    version: currentVersion,
    generatedAt: new Date().toISOString(),
    sourceFingerprint
  };

  try {
    if (!SOURCE_ONLY) {
      console.log('📦 [Beta Packager] Compiling Ready-To-Play Ad-Free Offline Bundle (VITE_AD_FREE=true)...');
      const adFreeOutDir = path.join(tempArchiveDir, 'ad_free_dist');
      runViteBuild(true, adFreeOutDir);

      const readyEntries = collectFiles(adFreeOutDir, READY_BUNDLE_ROOT, {
        excludeExtensions: new Set(['.zip'])
      });
      const readyZipTmpPath = path.join(tempArchiveDir, READY_BUNDLE_ZIP);
      writeZipArchive(readyZipTmpPath, readyEntries);
      const readyDestPath = path.join(DIST_DIR, READY_BUNDLE_ZIP);
      promoteZipAtomic(readyZipTmpPath, readyDestPath);
      const readyStat = fs.statSync(readyDestPath);
      manifest.readyToPlay = {
        fileName: READY_BUNDLE_ZIP,
        size: readyStat.size,
        sha256: sha256File(readyDestPath),
        fileCount: readyEntries.length,
        sourceFingerprint
      };
      console.log(`✅ [Beta Packager] Verified & saved dist/${READY_BUNDLE_ZIP} (${readyEntries.length} files, ${(readyStat.size / 1024 / 1024).toFixed(2)} MB).`);
    }

    if (!READY_ONLY) {
      console.log('📦 [Beta Packager] Packaging Ad-Free Tester Source Code Archive...');
      const sourceOverrides = new Map([
        ['src/System/UI/Ads/Interstitial/index.tsx', AD_FREE_INTERSTITIAL_TEMPLATE]
      ]);
      const sourceEntries = collectFiles(ROOT_DIR, AD_FREE_SOURCE_ROOT, {
        excludeTopDirs: SOURCE_EXCLUDE_TOP_DIRS,
        excludeExtensions: new Set(['.zip']),
        overrideFiles: sourceOverrides,
        filterSecrets: true
      });
      const sourceZipTmpPath = path.join(tempArchiveDir, AD_FREE_SOURCE_ZIP);
      writeZipArchive(sourceZipTmpPath, sourceEntries);
      const sourceDestPath = path.join(DIST_DIR, AD_FREE_SOURCE_ZIP);
      promoteZipAtomic(sourceZipTmpPath, sourceDestPath);
      const sourceStat = fs.statSync(sourceDestPath);
      manifest.adFreeSource = {
        fileName: AD_FREE_SOURCE_ZIP,
        size: sourceStat.size,
        sha256: sha256File(sourceDestPath),
        fileCount: sourceEntries.length,
        sourceFingerprint
      };
      console.log(`✅ [Beta Packager] Verified & saved dist/${AD_FREE_SOURCE_ZIP} (${sourceEntries.length} files, ${(sourceStat.size / 1024 / 1024).toFixed(2)} MB).`);
    }

    if (!SKIP_LIVE_BUILD) {
      console.log('📦 [Beta Packager] Compiling Live Beta Production Bundle into dist/...');
      const liveReadyTmp = path.join(tempArchiveDir, `keep_${READY_BUNDLE_ZIP}`);
      const liveSourceTmp = path.join(tempArchiveDir, `keep_${AD_FREE_SOURCE_ZIP}`);
      if (fs.existsSync(path.join(DIST_DIR, READY_BUNDLE_ZIP))) {
        fs.copyFileSync(path.join(DIST_DIR, READY_BUNDLE_ZIP), liveReadyTmp);
      }
      if (fs.existsSync(path.join(DIST_DIR, AD_FREE_SOURCE_ZIP))) {
        fs.copyFileSync(path.join(DIST_DIR, AD_FREE_SOURCE_ZIP), liveSourceTmp);
      }

      runViteBuild(false);

      if (fs.existsSync(liveReadyTmp)) {
        promoteZipAtomic(liveReadyTmp, path.join(DIST_DIR, READY_BUNDLE_ZIP));
      }
      if (fs.existsSync(liveSourceTmp)) {
        promoteZipAtomic(liveSourceTmp, path.join(DIST_DIR, AD_FREE_SOURCE_ZIP));
      }
    }

    writeManifestAtomic(manifest);
    console.log('✅ [Beta Packager] Manifest updated: dist/.beta-bundles-manifest.json');
  } finally {
    fs.rmSync(tempArchiveDir, { recursive: true, force: true });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
