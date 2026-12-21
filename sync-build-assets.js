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

if (fs.existsSync('dist')) {
  // 1. Clean redundant nested folders inside dist if present
  if (fs.existsSync('dist/Opossum_Ride_Adventure')) {
    fs.rmSync('dist/Opossum_Ride_Adventure', { recursive: true, force: true });
    console.log('Removed bloated nested dist/Opossum_Ride_Adventure directory');
  }
  if (fs.existsSync('dist/Beta_Edition_of_Opossum_Ride_Adventure')) {
    fs.rmSync('dist/Beta_Edition_of_Opossum_Ride_Adventure', { recursive: true, force: true });
    console.log('Removed non-standard nested dist/Beta_Edition_of_Opossum_Ride_Adventure directory');
  }

  // 2. Remove any legacy shadow zip archives from dist while preserving official Beta download bundles
  const distEntries = fs.readdirSync('dist');
  for (const f of distEntries) {
    if (f.endsWith('.zip') && LEGACY_SHADOW_ARCHIVES.has(f.toLowerCase())) {
      fs.rmSync(path.join('dist', f), { force: true });
      console.log(`Removed legacy shadow zip archive: ${f}`);
    }
  }

  // 3. Sync public/Assets into dist/Assets (C/, Python/, Web_Assembly/, Images/, JS/, CSS/)
  if (fs.existsSync('public/Assets')) {
    copyDirectory('public/Assets', 'dist/Assets');
  }

  // 4. Ensure CSS availability at Assets/CSS/style.css from fresh compiled stylesheet
  if (fs.existsSync('dist/Assets/CSS/index.css')) {
    copyFile('dist/Assets/CSS/index.css', 'dist/Assets/CSS/style.css');
  } else if (fs.existsSync('dist/CSS/style.css')) {
    copyFile('dist/CSS/style.css', 'dist/Assets/CSS/style.css');
  }

  // 5. Sync production .htaccess and VERSION.txt
  copyFile('public/.htaccess', 'dist/.htaccess');
  copyFile('public/VERSION.txt', 'dist/VERSION.txt');

  // 6. Ensure index.html references predictable Assets/JS/* & Assets/CSS/* with clean cache busting
  const indexPath = 'dist/index.html';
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
    console.log('✅ Cleaned, normalized, and verified dist/index.html with cache busting!');
  }
  console.log('✅ Production assets synchronized cleanly!');
}
