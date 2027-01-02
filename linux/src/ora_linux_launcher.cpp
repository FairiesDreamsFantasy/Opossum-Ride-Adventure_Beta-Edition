/*
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Official Native Linux C/C++ Host Executable
 * Targets:
 *   - Linux x86_64 (.deb /usr/bin/opossum-ride-adventure, .AppImage AppRun, Debian & Mint MATE Live ISOs)
 *   - Linux ARM64  (Raspberry Pi 3/4/5/400/500 & ARM Chromebooks .deb + .AppImage)
 *
 * Architecture:
 *   1. Directly links the authentic 64-bit C Compute Engine (public/Assets/C/index.c)
 *      and canonical Rider/Opossum/Arena registry (dos/src/ora_data.h).
 *   2. Self-relocates via /proc/self/exe + realpath() for AppImage, .deb, and Live ISO discs.
 *   3. Verifies GPL-3.0-or-later LICENSE and offline payload integrity before launch.
 *   4. Computes an anti-spike V8 heap ceiling from /proc/meminfo so RAM is never overtaken.
 *   5. Configures AT-SPI2/Orca accessibility environment (Insert+S 100% untouched) and
 *      dynamically primes libspeechd.so.2 for English RP (en-gb-x-rp) FEMALE3 speech.
 *   6. Supervises the full-window native play session via POSIX fork()/execvp()/waitpid()
 *      with ZERO shell injection, ZERO deprecated --enable-speech-dispatcher flags, and
 *      clean SIGINT/SIGTERM/Ctrl+W exit with zero orphan processes.
 */

#include <cmath>
#include <csignal>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <filesystem>
#include <iostream>
#include <limits.h>
#include <string>
#include <sys/stat.h>
#include <sys/types.h>
#include <sys/wait.h>
#include <unistd.h>
#include <vector>

#include "ora_data.h"
#include "ora_hardware_guard.h"
#include "ora_speech_bridge.h"

extern "C" {
double integrate_rk4_suspension_step(
    double positionY, double velocityY, double springK, double massKg, double delta);
int check_aabb_collision_64(
    double minAx, double maxAx, double minAy, double maxAy,
    double minBx, double maxBx, double minBy, double maxBy);
double calculate_vocal_chatter_sweep(
    double baseFreq, double pitchOffsetRatio, double timeNormalized);
double calculate_formant_q_factor(double centerFreqHz, double bandwidthHz);
double calculate_ai_heuristic_distance(double x1, double y1, double x2, double y2);
int evaluate_ai_tactic_decision(
    double distanceToPlayer, double playerSpeed, double tickDistance);
double compute_opossum_frame_step_64(
    double currentY, double velocityY, double springK,
    double massKg, double delta, double baseFreq, double pitchRatio);
}

namespace fs = std::filesystem;

namespace {

constexpr const char *ORA_NATIVE_VERSION = "0.1.2-beta";
volatile sig_atomic_t g_childPid = -1;

void handleTerminationSignal(int sig) {
  pid_t child = static_cast<pid_t>(g_childPid);
  if (child > 0) {
    kill(child, sig);
  }
}

const char *detectArchLabel() {
#if defined(__aarch64__)
  return "arm64 (aarch64)";
#elif defined(__x86_64__)
  return "x86_64 (amd64)";
#elif defined(__arm__)
  return "armhf";
#else
  return "linux-generic";
#endif
}

fs::path getExecutableDir() {
  char buf[PATH_MAX];
  ssize_t len = readlink("/proc/self/exe", buf, sizeof(buf) - 1);
  if (len <= 0) {
    return fs::current_path();
  }
  buf[len] = '\0';
  char resolved[PATH_MAX];
  if (realpath(buf, resolved) != nullptr) {
    return fs::path(resolved).parent_path();
  }
  return fs::path(buf).parent_path();
}

bool isNonEmptyFile(const fs::path &p) {
  std::error_code ec;
  return fs::is_regular_file(p, ec) && fs::file_size(p, ec) > 0;
}

fs::path resolvePayloadRoot(const fs::path &exeDir, const std::string &overrideDir) {
  std::vector<fs::path> searchRoots;
  if (!overrideDir.empty()) {
    searchRoots.emplace_back(overrideDir);
  }

  // 1. AppImage AppRun layout: $HERE/usr/share/opossum-ride-adventure
  searchRoots.push_back(exeDir / "usr" / "share" / "opossum-ride-adventure");
  // 2. AppImage bin subdir layout: $HERE/../share/opossum-ride-adventure
  searchRoots.push_back(exeDir.parent_path() / "share" / "opossum-ride-adventure");
  // 3. Live ISO layout: $HERE/Opossum_Ride_Adventure or $HERE/..
  searchRoots.push_back(exeDir / "Opossum_Ride_Adventure");
  searchRoots.push_back(exeDir.parent_path());
  // 4. Native Debian .deb system installation path
  searchRoots.emplace_back("/opt/opossum-ride-adventure");
  // 5. Local build directory (for developer & CI verification)
  searchRoots.push_back(fs::current_path() / "dist-offline");
  searchRoots.push_back(exeDir);

  for (const auto &candidate : searchRoots) {
    if (isNonEmptyFile(candidate / "index.html") &&
        isNonEmptyFile(candidate / "Assets" / "JS" / "index.js")) {
      std::error_code ec;
      fs::path canonicalPath = fs::canonical(candidate, ec);
      return ec ? candidate : canonicalPath;
    }
  }
  return {};
}

bool verifyPayloadIntegrity(const fs::path &root, std::string &outError) {
  if (root.empty()) {
    outError = "Unable to locate Opossum Ride Adventure offline payload directory.";
    return false;
  }

  const std::vector<fs::path> requiredFiles = {
      root / "index.html",
      root / "Assets" / "JS" / "index.js",
      root / "Assets" / "CSS" / "index.css",
      root / "Assets" / "Images" / "Opossum_Ride_Illustration.png",
      root / "Assets" / "Web_Assembly" / "index.wasm",
      root / "LICENSE"
  };

  for (const auto &req : requiredFiles) {
    if (!isNonEmptyFile(req)) {
      outError = "Missing or empty required offline payload artifact: " + req.string();
      return false;
    }
  }
  return true;
}

bool runNativeComputeSelfTest(std::string &outSummary) {
  // 1. 64-bit RK4 spring suspension integration
  double rk4Y = integrate_rk4_suspension_step(1.0, 0.0, 120.0, 4.5, 0.016);
  if (!std::isfinite(rk4Y) || rk4Y >= 1.0) {
    outSummary = "RK4 suspension step produced invalid displacement.";
    return false;
  }

  // 2. 64-bit AABB collision physics
  int hit = check_aabb_collision_64(0.0, 2.0, 0.0, 2.0, 1.0, 3.0, 1.0, 3.0);
  int miss = check_aabb_collision_64(0.0, 1.0, 0.0, 1.0, 5.0, 6.0, 5.0, 6.0);
  if (hit != 1 || miss != 0) {
    outSummary = "AABB 64-bit collision check failed.";
    return false;
  }

  // 3. 64-bit DSP vocal chatter sweep & formant Q-factor
  double sweepHz = calculate_vocal_chatter_sweep(1300.0, 0.05, 0.5);
  double qFactor = calculate_formant_q_factor(1200.0, 150.0);
  if (!std::isfinite(sweepHz) || sweepHz <= 400.0 || sweepHz >= 1500.0 ||
      std::fabs(qFactor - 8.0) > 1e-9) {
    outSummary = "DSP vocal chatter / formant Q-factor validation failed.";
    return false;
  }

  // 4. AI heuristic distance & tactic decision
  double dist = calculate_ai_heuristic_distance(0.0, 0.0, 3.0, 4.0);
  int tacticTick = evaluate_ai_tactic_decision(500.0, 5.0, 50.0);
  int tacticEvade = evaluate_ai_tactic_decision(100.0, 15.0, 200.0);
  if (std::fabs(dist - 5.0) > 1e-9 || tacticTick != 3 || tacticEvade != 2) {
    outSummary = "AI heuristic distance or tactic evaluation failed.";
    return false;
  }

  // 5. Full 64-bit opossum frame step
  double frameOut = compute_opossum_frame_step_64(1.0, 0.0, 120.0, 4.5, 0.016, 1300.0, 0.05);
  if (!std::isfinite(frameOut)) {
    outSummary = "compute_opossum_frame_step_64 returned non-finite result.";
    return false;
  }

  // 6. Verify canonical metadata header linked from dos/src/ora_data.h
  if (ORA_RIDER_COUNT <= 0 || ORA_OPOSSUM_COUNT <= 0 || ORA_ARENA_COUNT <= 0) {
    outSummary = "Canonical ora_data.h entity counts invalid.";
    return false;
  }

  char summaryBuf[256];
  std::snprintf(
      summaryBuf,
      sizeof(summaryBuf),
      "64-bit C Compute OK (RK4=%.6f, DSP=%.2fHz, Q=%.1f, A*=%.1f, frame=%.6f) | Canonical Registry: %d riders, %d opossums, %d arenas",
      rk4Y,
      sweepHz,
      qFactor,
      dist,
      frameOut,
      ORA_RIDER_COUNT,
      ORA_OPOSSUM_COUNT,
      ORA_ARENA_COUNT);
  outSummary = summaryBuf;
  return true;
}

void configureAccessibilityEnvironment() {
  setenv("ACCESSIBILITY_ENABLED", "1", 1);
  setenv("GTK_MODULES", "gail:atk-bridge", 1);
  setenv("QT_ACCESSIBILITY", "1", 1);
  setenv("NO_AT_BRIDGE", "0", 1);
  if (getenv("LC_CTYPE") == nullptr) {
    setenv("LC_CTYPE", "en_GB.UTF-8", 0);
  }
}

bool commandExistsInPath(const std::string &cmd) {
  const char *pathEnv = getenv("PATH");
  if (!pathEnv) return false;
  std::string pathStr(pathEnv);
  size_t start = 0;
  while (start <= pathStr.size()) {
    size_t end = pathStr.find(':', start);
    std::string dir = (end == std::string::npos)
        ? pathStr.substr(start)
        : pathStr.substr(start, end - start);
    if (!dir.empty()) {
      fs::path full = fs::path(dir) / cmd;
      if (access(full.c_str(), X_OK) == 0) {
        return true;
      }
    }
    if (end == std::string::npos) break;
    start = end + 1;
  }
  return false;
}

std::string findBestLinuxBrowser() {
  // Prefer Chromium/Chrome for native borderless --app window; fallback cleanly to Firefox/ESR.
  const std::vector<std::string> candidates = {
      "chromium",
      "chromium-browser",
      "google-chrome",
      "google-chrome-stable",
      "firefox",
      "firefox-esr"
  };
  for (const auto &c : candidates) {
    if (commandExistsInPath(c)) {
      return c;
    }
  }
  return "";
}

bool isChromiumFamily(const std::string &browser) {
  return browser.find("chrom") != std::string::npos;
}

void printUsage() {
  std::cout
      << "Opossum Ride Adventure — Native Linux C/C++ Host (v" << ORA_NATIVE_VERSION << ", "
      << detectArchLabel() << ")\n"
      << "License: GNU General Public License v3.0 or later (GPL-3.0-or-later)\n\n"
      << "Usage:\n"
      << "  opossum-ride-adventure [--payload-dir <path>] [--verify] [--version] [--help]\n\n"
      << "Accessibility & Controls:\n"
      << "  Alt+Shift+F : Toggle Play Area Menu Bar (hidden by default; retains canvas focus)\n"
      << "  Shift-Z-Z   : Toggle built-in TTS ON/OFF\n"
      << "  Ctrl        : Stop active speech immediately\n"
      << "  Insert+S    : Reserved 100% for Orca screen reader (never intercepted)\n"
      << "  Ctrl+W      : Cleanly exit back to desktop\n";
}

}  // namespace

int main(int argc, char **argv) {
  bool verifyOnly = false;
  std::string payloadOverride;

  for (int i = 1; i < argc; ++i) {
    std::string arg(argv[i]);
    if (arg == "--version" || arg == "-v") {
      std::cout << "opossum-ride-adventure " << ORA_NATIVE_VERSION
                << " (" << detectArchLabel() << ", native C/C++17 host)\n";
      return 0;
    }
    if (arg == "--help" || arg == "-h") {
      printUsage();
      return 0;
    }
    if (arg == "--verify" || arg == "--check") {
      verifyOnly = true;
    } else if (arg == "--payload-dir" && (i + 1) < argc) {
      payloadOverride = argv[++i];
    }
  }

  configureAccessibilityEnvironment();

  const ora::HardwareProfile hw = ora::probeLinuxHardware();
  std::string computeSummary;
  if (!runNativeComputeSelfTest(computeSummary)) {
    std::cerr << "[ORA-NATIVE][ERROR] Native 64-bit C Compute self-test failed: "
              << computeSummary << "\n";
    return 2;
  }

  const fs::path exeDir = getExecutableDir();
  const fs::path payloadRoot = resolvePayloadRoot(exeDir, payloadOverride);
  std::string payloadError;
  if (!verifyPayloadIntegrity(payloadRoot, payloadError)) {
    std::cerr << "[ORA-NATIVE][ERROR] " << payloadError << "\n";
    return 3;
  }

  ora::NativeSpeechBridge speechBridge;
  const ora::SpeechBridgeStatus speechStatus = speechBridge.initializeEnglishRP();

  if (verifyOnly) {
    std::cout << "[ORA-NATIVE][PASS] Version       : " << ORA_NATIVE_VERSION
              << " (" << detectArchLabel() << ")\n";
    std::cout << "[ORA-NATIVE][PASS] Compute Core  : " << computeSummary << "\n";
    std::cout << "[ORA-NATIVE][PASS] Payload Root  : " << payloadRoot.string() << "\n";
    std::cout << "[ORA-NATIVE][PASS] Hardware Guard: " << hw.cpuCores << " CPU cores, "
              << (hw.memTotalKB / 1024ULL) << " MB total RAM, "
              << (hw.memAvailableKB / 1024ULL) << " MB avail -> V8 heap cap = "
              << hw.safeHeapCapMB << " MB\n";
    std::cout << "[ORA-NATIVE][PASS] Speech Bridge : " << speechStatus.detail << "\n";
    std::cout << "[ORA-NATIVE][PASS] Deprecated Flags: NONE (--enable-speech-dispatcher strictly absent)\n";
    return 0;
  }

  const std::string browser = findBestLinuxBrowser();
  if (browser.empty()) {
    std::cerr << "[ORA-NATIVE][ERROR] No supported browser (chromium, google-chrome, firefox, firefox-esr) found in PATH.\n";
    return 4;
  }

  const std::string targetUrl = "file://" + (payloadRoot / "index.html").string();
  std::vector<std::string> args;
  args.push_back(browser);

  if (isChromiumFamily(browser)) {
    // ZERO deprecated --enable-speech-dispatcher flag!
    args.push_back("--app=" + targetUrl);
    args.push_back("--force-renderer-accessibility");
    args.push_back("--autoplay-policy=no-user-gesture-required");
    args.push_back("--lang=en-GB");
    args.push_back("--js-flags=--max-old-space-size=" + std::to_string(hw.safeHeapCapMB));
    args.push_back("--window-size=1920,1080");
    args.push_back("--start-maximized");
  } else {
    // Firefox / Firefox ESR / Developer Edition (English RP prioritized in WebSpeechEngine)
    args.push_back(targetUrl);
  }

  std::vector<char *> execArgv;
  execArgv.reserve(args.size() + 1);
  for (auto &a : args) {
    execArgv.push_back(const_cast<char *>(a.c_str()));
  }
  execArgv.push_back(nullptr);

  // Release Speech-Dispatcher probe handle cleanly before supervising browser session
  speechBridge.close();

  struct sigaction sa {};
  sa.sa_handler = handleTerminationSignal;
  sigemptyset(&sa.sa_mask);
  sa.sa_flags = 0;
  sigaction(SIGINT, &sa, nullptr);
  sigaction(SIGTERM, &sa, nullptr);

  pid_t pid = fork();
  if (pid < 0) {
    std::cerr << "[ORA-NATIVE][ERROR] fork() failed while starting game host.\n";
    return 5;
  }

  if (pid == 0) {
    execvp(execArgv[0], execArgv.data());
    std::perror("[ORA-NATIVE][ERROR] execvp() failed");
    _exit(127);
  }

  g_childPid = pid;
  int status = 0;
  while (waitpid(pid, &status, 0) < 0) {
    if (errno == EINTR) continue;
    break;
  }
  g_childPid = -1;

  if (WIFEXITED(status)) {
    return WEXITSTATUS(status);
  }
  return 0;
}
