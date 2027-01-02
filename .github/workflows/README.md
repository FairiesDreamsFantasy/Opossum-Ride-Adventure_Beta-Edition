# `.github/workflows/` — Beta Edition Workflow Reference

**Project:** Opossum Ride Adventure — Beta Edition (`v0.1.2 Beta`)  
**Default Branch:** `main`  
**License:** GNU General Public License v3.0 or later (`GPL-3.0-or-later`)  
**Total Workflows:** 8 Active YAML Pipelines + `actions.lock` (`v0.0.3`)

---

## 1. Master Workflow Index

| # | File | Purpose | Triggers & Branches | Permissions |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `typecheck-and-build.yml` | TypeScript strict check + `npm run build:bundles` + deterministic `dist/` layout verification | `push` / `pull_request` on `main`, `Beta`, `Stable`, `development` | Default (`read`) |
| 2 | `build-and-deploy.yml` | TypeScript strict check + `npm run build:bundles` + auto-commit `dist/**` for cPanel | `push` on `main`, `Beta`, `Stable`, `stable-cpanel-deployment`; `workflow_dispatch` | `contents: write` |
| 3 | `distro-offline-web.yml` | Classic `file://`-safe offline HTML/JS/CSS archive (zero ads, no server-only nav/footer) + native Linux `x86_64` host | `push` / `pull_request` on `main`, `Beta`, `Stable`; `workflow_dispatch` | `contents: read` |
| 4 | `distro-chromeos.yml` | Chrome OS / ChromeOS Flex offline HTML + installable PWA ZIP | `push` / `pull_request` on `main`, `Beta`, `Stable`; `workflow_dispatch` | `contents: read` |
| 5 | `distro-linux-appimage-deb.yml` | Native C/C++17 ELF host + `.deb` and `.AppImage` (`amd64` + `arm64`, zero Snap) | `push` / `pull_request` on `main`, `Beta`, `Stable`; `workflow_dispatch` | `contents: read` |
| 6 | `distro-debian-and-mint-iso.yml` | Debian Live & Linux Mint (MATE / LMDE) Live ISOs with English RP `FEMALE3` speech hook | `push` / `pull_request` on `main`, `Beta`, `Stable`; `workflow_dispatch` | `contents: read` |
| 7 | `distro-freedos-iso.yml` | FreeDOS DJGPP 32-bit `ORA.EXE`, 1.44 MB FAT12 floppy, bootable El Torito ISO | `push` / `pull_request` on `main`, `Beta`, `Stable`; `workflow_dispatch` | `contents: read` |
| 8 | `distro-everdrive.yml` | EverDrive & open homebrew cartridge bundle (`EVERDRIVE_N64`, `MEGA_EVERDRIVE`, `FXPAK_PRO`) | `push` / `pull_request` on `main`, `Beta`, `Stable`; `workflow_dispatch` | `contents: read` |

---

## 2. Shared Engineering Invariants

1. **Node 24–native pinned actions (`actions.lock`):**
   - `actions/checkout@v7.0.1`
   - `actions/setup-node@v7.2.0` (with `package-manager-cache: false`)
   - `actions/upload-artifact@v7.0.2`
   - `stefanzweifel/git-auto-commit-action@v7.3.1`
2. **Offline `file://` Chrome OS safety (`vite.offline.config.ts`):**
   - Forces `__OPOSSUM_AD_FREE_BUILD__ = true` so `Landing_Page` omits `#Navigation` and `#Footer_Links` offline while preserving them in server-hosted `dist/`.
   - Emits classic deferred IIFE (`Assets/JS/index.js`, `Assets/CSS/index.css`), removes `type="module"`, `crossorigin`, and `modulepreload`, and rejects `jsxDEV` or uncompiled `import.meta`.
3. **Zero Snap & Zero Deprecated Flags:**
   - No `snapcraft.yaml` / `snap/` packages permitted.
   - `--enable-speech-dispatcher` is strictly forbidden across all workflows and native launchers; Linux hosts dynamically load `libspeechd.so.2` with `en-gb-x-rp`.
4. **Canonical FreeDOS & Native C/C++17 Sync:**
   - Every `distro-*.yml` workflow runs `npm run export:dos-data`, `npm run build:offline`, and `npm run test:offline-8` before packaging artifacts and generating `SHA256SUMS*.txt`.
5. **Version Handling:**
   - Workflows read `VERSION.txt` (`0.1.2 Beta` → whitespace stripped to `0.1.2Beta`) with fallback `'0.1.2-beta'`.
