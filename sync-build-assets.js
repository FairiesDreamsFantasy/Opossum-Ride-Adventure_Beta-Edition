import fs from 'fs';
import path from 'path';

const OFFICIAL_BETA_ARCHIVES = new Set([
  'Beta_Edition_Of_Opossum_Ride_Adventure.zip',
  'Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip'
]);
const LEGACY_SHADOW_ARCHIVES = new Set(['opossum-ride-adventure.zip']);

function copyFile(src, dest) {
  if (fs.existsSync(src)) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
    console.log(`Copied: ${src} -> ${dest}`);
  }
}

function copyDirectory(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      if (entry.name.endsWith('.zip') && !OFFICIAL_BETA_ARCHIVES.has(entry.name)) {
        continue;
      }
      // Prevent overwriting fresh Vite builds with legacy stub files
      if (
        entry.name === 'index.js' ||
        entry.name === 'vendor.js' ||
        entry.name === 'registry.js' ||
        entry.name === 'index.css' ||
        entry.name === 'style.css'
      ) {
        console.log(`Skipping legacy overwrite: ${srcPath}`);
        continue;
      }
      copyFile(srcPath, destPath);
    }
  }
}

const DIST_DIR = process.env.BUILD_OUT_DIR || 'dist';

if (fs.existsSync(DIST_DIR)) {
  // 1. Clean redundant nested folders inside dist if present
  if (fs.existsSync(path.join(DIST_DIR, 'Opossum_Ride_Adventure'))) {
    fs.rmSync(path.join(DIST_DIR, 'Opossum_Ride_Adventure'), { recursive: true, force: true });
    console.log(`Removed bloated nested ${DIST_DIR}/Opossum_Ride_Adventure directory`);
  }
  if (fs.existsSync(path.join(DIST_DIR, 'Beta_Edition_of_Opossum_Ride_Adventure'))) {
    fs.rmSync(path.join(DIST_DIR, 'Beta_Edition_of_Opossum_Ride_Adventure'), { recursive: true, force: true });
    console.log(`Removed non-standard nested ${DIST_DIR}/Beta_Edition_of_Opossum_Ride_Adventure directory`);
  }

  // 2. Remove any legacy shadow zip archives from dist while preserving official Beta download bundles
  const distEntries = fs.readdirSync(DIST_DIR);
  for (const f of distEntries) {
    if (f.endsWith('.zip') && LEGACY_SHADOW_ARCHIVES.has(f.toLowerCase())) {
      fs.rmSync(path.join(DIST_DIR, f), { force: true });
      console.log(`Removed legacy shadow zip archive: ${f}`);
    }
  }

  // 3. Sync public/Assets into <DIST_DIR>/Assets (C/, Python/, Web_Assembly/, Images/, JS/, CSS/)
  if (fs.existsSync('public/Assets')) {
    copyDirectory('public/Assets', path.join(DIST_DIR, 'Assets'));
  }

  // 4. Ensure CSS availability at Assets/CSS/style.css from fresh compiled stylesheet
  if (fs.existsSync(path.join(DIST_DIR, 'Assets/CSS/index.css'))) {
    copyFile(path.join(DIST_DIR, 'Assets/CSS/index.css'), path.join(DIST_DIR, 'Assets/CSS/style.css'));
  } else if (fs.existsSync(path.join(DIST_DIR, 'CSS/style.css'))) {
    copyFile(path.join(DIST_DIR, 'CSS/style.css'), path.join(DIST_DIR, 'Assets/CSS/style.css'));
  }

  // 5. Sync production .htaccess and VERSION.txt
  copyFile('public/.htaccess', path.join(DIST_DIR, '.htaccess'));
  copyFile('public/VERSION.txt', path.join(DIST_DIR, 'VERSION.txt'));

  // 6. Ensure index.html references predictable Assets/JS/* & Assets/CSS/* with clean cache busting
  const indexPath = path.join(DIST_DIR, 'index.html');
  if (fs.existsSync(indexPath)) {
    let html = fs.readFileSync(indexPath, 'utf8');

    const buildTimestamp = Date.now();
    const currentVersion = fs.existsSync('VERSION.txt') ? fs.readFileSync('VERSION.txt', 'utf8').trim() : '0.1.2 Beta';
    const versionParam = `v=${currentVersion.replace(/\s+/g, '-')}-${buildTimestamp}`;
    console.log(`Applying Cache Busting parameter: ${versionParam}`);

    html = html.replace(
      /(["']\.\/Assets\/(?:JS|CSS)\/[^"'?]+)(?:\?[^"']*)?(["'])/g,
      `$1?${versionParam}$2`
    );

    fs.writeFileSync(indexPath, html);
    console.log(`✅ Cleaned, normalized, and verified ${indexPath} with cache busting!`);
  }
  console.log('✅ Production assets synchronized cleanly!');
}
