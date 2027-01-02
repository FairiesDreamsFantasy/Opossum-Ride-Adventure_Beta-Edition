# `.github/` — Beta Edition CI/CD, Governance & Multi-Platform Offline Distribution

**Project:** Opossum Ride Adventure — Beta Edition (`v0.1.2 Beta`)  
**Repository:** `https://github.com/FairiesDreamsFantasy/Opossum-Ride-Adventure_Beta-Edition.git`  
**Default Branch:** `main`  
**License:** GNU General Public License v3.0 or later (`GPL-3.0-or-later`)

This directory houses the repository ownership policy and all 8 GitHub Actions pipelines (2 continuous web/cPanel workflows + 6 offline multi-platform distribution workflows) synchronized with Stable Edition's engineering standards and adapted for the Beta Edition `main` branch.

---

## 1. Directory Contents

| Path | Role |
| :--- | :--- |
| `CODEOWNERS` | Protects build configs (`vite.config.ts`, `vite.offline.config.ts`), `package.json`, `.cpanel.yml`, workflows, sentinel, offline verification scripts, `dos/`, and `linux/` under `@FairiesDreamsFantasy`. |
| `workflows/actions.lock` | Machine-generated `v0.0.3` lockfile pinning all 4 direct actions to immutable `sha1-` commits (`actions/checkout@v7.0.1`, `actions/setup-node@v7.2.0`, `actions/upload-artifact@v7.0.2`, `stefanzweifel/git-auto-commit-action@v7.3.1`). |
| `workflows/README.md` | Detailed engineering reference for every workflow YAML, trigger matrix, verification gate, and offline artifact output. |
| `workflows/*.yml` | 8 active workflows targeting `main` (alongside `Beta` and `Stable`). |

---

## 2. Offline Distribution Matrix

| Workflow | Target Platform | Runtime Architecture | Output Artifacts |
| :--- | :--- | :--- | :--- |
| `workflows/distro-offline-web.yml` | Offline HTML/JS/CSS | Classic deferred IIFE (`file://`-safe, zero ads, no server-only nav/footer) + native `x86_64` C/C++17 host | `Opossum_Ride_Adventure.zip` + `SHA256SUMS.txt` |
| `workflows/distro-chromeos.yml` | Chrome OS / ChromeOS Flex | Classic offline HTML + installable PWA (`manifest.webmanifest`, `sw.js`, PNG icons) | `Opossum_Ride_Adventure_ChromeOS.zip` + `SHA256SUMS_CHROMEOS.txt` |
| `workflows/distro-linux-appimage-deb.yml` | Linux (`amd64` + `arm64`) | Native C/C++17 ELF host (`-static-libstdc++`, `libspeechd.so.2`, zero Snap) + `.deb` & `.AppImage` | `.deb` + `.AppImage` + `SHA256SUMS_*.txt` |
| `workflows/distro-debian-and-mint-iso.yml` | Debian & Linux Mint Live ISOs | Debian Live & Linux Mint MATE/LMDE disc images with English RP `FEMALE3` speech hook | `.iso` + `SHA256SUMS_*.txt` |
| `workflows/distro-freedos-iso.yml` | FreeDOS Live ISO & Floppy | DJGPP 32-bit DPMI `ORA.EXE`, 1.44 MB FAT12 floppy image, El Torito bootable ISO | `.iso` + `.img` + `.zip` + `SHA256SUMS_FREEDOS.txt` |
| `workflows/distro-everdrive.yml` | EverDrive / Open Homebrew | Canonical C core (`ora_data.h`) + offline bundle + EverDrive hardware manifest | `Opossum_Ride_Adventure_EverDrive.zip` + `SHA256SUMS_EVERDRIVE.txt` |

---

## 3. Branch-to-Pipeline Topology

```text
  [main / Beta / Stable / development]
         ├──► typecheck-and-build.yml   (tsc --noEmit + npm run build:bundles + dist/ layout check)

  [main / Beta / Stable / stable-cpanel-deployment]
         ├──► build-and-deploy.yml      (tsc --noEmit + npm run build:bundles + auto-commit dist/**)

  [main / Beta / Stable + workflow_dispatch]
         ├──► distro-offline-web.yml
         ├──► distro-chromeos.yml
         ├──► distro-linux-appimage-deb.yml
         ├──► distro-debian-and-mint-iso.yml
         ├──► distro-freedos-iso.yml
         └──► distro-everdrive.yml
```

## 4. Local Offline Commands

```bash
npm run export:dos-data      # Generate dos/src/ora_data.h from canonical TypeScript registries
npm run build:offline        # Emit classic file://-safe ad-free IIFE bundle into dist-offline/
npm run build:linux-native   # Compile linux/build/opossum-ride-adventure-x86_64
make -C dos host-test        # Compile & run host smoke test for dos/src/ora_main.c
npm run test:offline-8       # Run the 8-test offline distribution verification suite
npm run build:bundles        # Build Beta Edition server dist/ + downloadable ZIP bundles
```
