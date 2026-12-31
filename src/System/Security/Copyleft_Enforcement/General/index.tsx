/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

  export interface CopyleftPlatformCheckResult {
  isCompliant: boolean;
  platformType: "PC_OPEN_BROWSER" | "HOMEBREW_DEVICE" | "CLOSED_PROPRIETARY_DRM_CONSOLE" | "PHYSICAL_OPTICAL_DISC_DRM" | "DIGITAL_DOWNLOAD_DRM" | "NINTENDO_SWITCH_DRM_CARTRIDGE" | "SERVER_SIDE_DRM" | "VHS_TAPE_DRM" | "AUDIO_CASSETTE_DRM" | "UNKNOWN";
  detectedSignature?: string;
  enforcementMessage?: string;
  canRideOpossum?: boolean;
}

export const COPYLEFT_MESSAGES = {
  // Nintendo Switch Physical Cartridge with DRM
  NINTENDO_SWITCH_DRM_CARTRIDGE:
    "DRM-infected cart ahead! This game appears to be illegally distributed to this platform, and violated the GPL and software freedom. This game may be playable, but you won't able to ride our crafted opossums, but only walk alongside them via POV. Please use a home brew device, DRM-Free cartridge, or visit arcade.fairiesdreamsfantasy.com/Opossum_Ride_Adventure/ to play our game for free. We don't permit distribution of our games to walled gardens. If you are a legitimate developer who has used home brew tools to distribute this game via physical media, please ensure your physical media like your cartridge is DRM-Free for the best experience. Thank you!!",

  // Physical Optical Disc with DRM
  PHYSICAL_OPTICAL_DISC_DRM:
    "Warning: This game appears to be compromized by DRM implemented by a disgruntled developer or company. If you somehow got this disc that violates copy left, you should always report a problem with proper professionals available in your area. This is an unauthorized DRM-Enabled copy of this material.",
  
  // Downloaded Digital Copy with DRM / unauthorized packaging
  DIGITAL_DOWNLOAD_DRM:
    "Unfortunately, you must've got the wrong copy of this game. Please visit our website to play our game that is 'DRM-Free', or find a home brew network where this game is available. You can always report a problem with this copy.",

  // Server-Side DRM & Remote Cloud License Wall
  SERVER_SIDE_DRM:
    "Warning: This game appears to be modified to rely on unauthorized server-side DRM or remote cloud license verification by a disgruntled website owner or third party. In accordance with the GNU GPL v3 and our core philosophy, Opossum Ride Adventure is strictly DRM-Free and operates entirely offline and locally without cloud telemetry, accounts, or remote auth walls. Please visit arcade.fairiesdreamsfantasy.com/Opossum_Ride_Adventure/ to play the authentic, DRM-Free version.",

  // VHS-Based Tape Media with DRM
  VHS_TAPE_DRM:
    "Unfortunately, this game can't be loaded, due to use of DRM. Most likely you got an illegal copy of this material. If you somehow purchased this material with no intention, you should always contact your local professionals for help, such as law enforcement in your local area.",

  // Audio-Based Cassette Media with DRM
  AUDIO_CASSETTE_DRM:
    "Unfortunately, you got a non-legitimate copy of this game. If you believed you bought this copy that is not right, and you believed a seller is to blame, contact your local law enforcement for help.",

  // Closed Proprietary Console Wrapper
  CLOSED_CONSOLE_DRM:
    "To play this game, please use a PC, or a home brew device. Thank you!!"
};

/**
 * Hard enforcement copyleft verification logic.
 * Detects closed-source DRM console wrappers, infected optical discs, and unauthorized digital download packages.
 */
export function evaluateCopyleftCompliance(): CopyleftPlatformCheckResult {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return {
      isCompliant: true,
      platformType: "PC_OPEN_BROWSER"
    };
  }

  const userAgent = (navigator.userAgent || "").toLowerCase();
  const win = window as any;
  const href = (window.location && window.location.href ? window.location.href : "").toLowerCase();
  const protocol = (window.location && window.location.protocol ? window.location.protocol : "").toLowerCase();

  // 1. Detection of Physical Optical Discs with unauthorized DRM wrappers / sector locks
  const isOpticalDiscEnvironment = 
    protocol === "file:" && (
      href.includes("/cdrom") ||
      href.includes("/media/cdrom") ||
      href.includes("/mnt/cdrom") ||
      /^[a-z]:[\\/].*(?:cd|dvd|bluray|disc)/i.test(href) ||
      !!win.__OPTICAL_DISC_SESSION__
    );

  const hasOpticalDiscDRM = 
    isOpticalDiscEnvironment && (
      !!win.__SECURE_DISC__ ||
      !!win.__SECTOR_VALIDATION__ ||
      !!win.__DISC_ENCRYPTED__ ||
      !!win.__DRM_DONGLE_ACTIVE__ ||
      userAgent.includes("securom") ||
      userAgent.includes("safedisc") ||
      userAgent.includes("starforce")
    );

  if (hasOpticalDiscDRM) {
    return {
      isCompliant: false,
      platformType: "PHYSICAL_OPTICAL_DISC_DRM",
      detectedSignature: "Physical Optical Disc DRM Infection",
      enforcementMessage: COPYLEFT_MESSAGES.PHYSICAL_OPTICAL_DISC_DRM
    };
  }

  // 2. Detection of unauthorized Downloaded Digital Binary Wrappers (Electron/Tauri/Cordova packaging with DRM)
  const isClosedBinaryWrapper = 
    !!win.electron || 
    !!win.__TAURI__ || 
    !!win.cordova || 
    !!win.Capacitor ||
    !!win.__DIGITAL_DOWNLOAD_DRM__ ||
    userAgent.includes("ms-appx") ||
    userAgent.includes("packagedapp");

  if (isClosedBinaryWrapper) {
    return {
      isCompliant: false,
      platformType: "DIGITAL_DOWNLOAD_DRM",
      detectedSignature: "Digital Download Unauthorized DRM Wrapper",
      enforcementMessage: COPYLEFT_MESSAGES.DIGITAL_DOWNLOAD_DRM
    };
  }

  // Server-Side DRM & Remote Cloud License Wall Detection
  const hasServerSideDRM = 
    !!win.__SERVER_DRM__ ||
    !!win.__CLOUD_LICENSE_SERVER__ ||
    !!win.__REMOTE_AUTH_WALL__ ||
    !!win.__LICENSE_GATE__ ||
    href.includes("license_check=true") ||
    href.includes("cloud_drm=active");

  if (hasServerSideDRM) {
    return {
      isCompliant: false,
      platformType: "SERVER_SIDE_DRM",
      detectedSignature: "Unauthorized Server-Side DRM / Remote License Wall",
      enforcementMessage: COPYLEFT_MESSAGES.SERVER_SIDE_DRM
    };
  }

  // VHS Tape Media DRM Detection (Analog signal scrambling, Macrovision, line-21 burst locks)
  const isVHSTapeEnvironment = 
    href.includes("/vhs") ||
    href.includes("/vhs_tape") ||
    !!win.__VHS_DATA_SESSION__;

  const hasVHSTapeDRM = 
    isVHSTapeEnvironment && (
      !!win.__MACROVISION_ACTIVE__ ||
      !!win.__VHS_TAPE_DRM__ ||
      !!win.__ANALOG_VIDEO_DRM__ ||
      !!win.__CGMS_A_DRM__ ||
      userAgent.includes("macrovision") ||
      userAgent.includes("vhs_drm")
    );

  if (hasVHSTapeDRM) {
    return {
      isCompliant: false,
      platformType: "VHS_TAPE_DRM",
      detectedSignature: "VHS Tape Analog Signal DRM Scrambling",
      enforcementMessage: COPYLEFT_MESSAGES.VHS_TAPE_DRM
    };
  }

  // Audio Cassette Media DRM Detection (FSK tone scramblers, datasette locks, proprietary frequency gates)
  const isAudioCassetteEnvironment =
    href.includes("/cassette") ||
    href.includes("/datasette") ||
    href.includes("/tape_loader") ||
    !!win.__CASSETTE_DATA_SESSION__;

  const hasAudioCassetteDRM =
    isAudioCassetteEnvironment && (
      !!win.__CASSETTE_DRM__ ||
      !!win.__AUDIO_TONE_LOCK__ ||
      !!win.__DATASSETTE_SCRAMBLER__ ||
      !!win.__FSK_TONE_GATE__ ||
      userAgent.includes("datasette_drm") ||
      userAgent.includes("cassette_scrambler")
    );

  if (hasAudioCassetteDRM) {
    return {
      isCompliant: false,
      platformType: "AUDIO_CASSETTE_DRM",
      detectedSignature: "Audio Cassette Data Scrambled Tone DRM",
      enforcementMessage: COPYLEFT_MESSAGES.AUDIO_CASSETTE_DRM
    };
  }

  // 3. Detection of Nintendo Switch Physical Cartridge with DRM
  const isSwitchCartridgeEnvironment =
    (userAgent.includes("nintendo switch") || !!win.Nintendo || !!win.nx || !!win.__NINTENDO_CARTRIDGE__) &&
    (href.includes("/switch_cart") || href.includes("/gamecard") || !!win.__SWITCH_CARTRIDGE_DRM__ || !!win.__NX_CARD_ROM__ || userAgent.includes("lotcheck"));

  if (isSwitchCartridgeEnvironment) {
    return {
      isCompliant: false,
      platformType: "NINTENDO_SWITCH_DRM_CARTRIDGE",
      detectedSignature: "Nintendo Switch Physical DRM Cartridge",
      enforcementMessage: COPYLEFT_MESSAGES.NINTENDO_SWITCH_DRM_CARTRIDGE,
      canRideOpossum: false
    };
  }

  // 4. Detection of closed Nintendo Switch native app/store wrappers & proprietary SDK shims
  const isNintendoNativeWrapper = 
    !!win.Nintendo || 
    !!win.nx || 
    !!win.webkit?.messageHandlers?.nintendo ||
    (userAgent.includes("nintendo switch") && !userAgent.includes("mozilla"));

  // 4. Detection of closed Sony PlayStation native store app wrappers & SDK shims
  const isPlayStationNativeWrapper = 
    !!win.PlayStation ||
    !!win.psn ||
    !!win.webkit?.messageHandlers?.playstation ||
    (userAgent.includes("playstation") && !userAgent.includes("mozilla"));

  // 5. Detection of closed Microsoft Xbox native store app wrappers & UWP DRM containers
  const isXboxNativeWrapper = 
    !!win.Xbox ||
    !!win.Windows?.Xbox;

  // 6. Verify legitimate open homebrew devices (Linux-based retro handhelds, custom kernels)
  const isHomebrew = 
    userAgent.includes("homebrew") || 
    userAgent.includes("retroarch") ||
    userAgent.includes("miyoo") ||
    userAgent.includes("anbernic") ||
    win.__FDF_HOMEBREW_AUTHENTICATED__ === true;

  if (isHomebrew) {
    return {
      isCompliant: true,
      platformType: "HOMEBREW_DEVICE"
    };
  }

  // Hard enforcement trip if closed corporate DRM console wrappers are identified
  if (isNintendoNativeWrapper || isPlayStationNativeWrapper || isXboxNativeWrapper) {
    const signature = isNintendoNativeWrapper
      ? "Nintendo Native DRM Wrapper"
      : isPlayStationNativeWrapper
      ? "PlayStation Native DRM Wrapper"
      : "Xbox Native DRM Container";

    return {
      isCompliant: false,
      platformType: "CLOSED_PROPRIETARY_DRM_CONSOLE",
      detectedSignature: signature,
      enforcementMessage: COPYLEFT_MESSAGES.CLOSED_CONSOLE_DRM
    };
  }

  // Permitted: Standard open web browsers on PC (Linux, Windows, macOS, BSD) or open console browsers (e.g. Edge on Xbox)
  return {
    isCompliant: true,
    platformType: "PC_OPEN_BROWSER"
  };
}

export const PIRATED_SWITCH_CARTRIDGE_CONFIG = {
  // 1. Shrunk Opossum Dimensions
  largeJillShoulderHeightInches: 24, // 24 inches high for scale for large Jills
  jackShoulderHeightInches: 12,      // 12 inches short for Jack opossums
  
  // 2. Character & Perspective
  lockedCharacter: "George",
  forcedViewMode: "POV",
  canRideOpossums: false,
  walkAlongsideOnly: true,

  // 3. Mount Humiliation
  mountType: "Donkey (Christianity / Babylonian Mount)",
  arenaType: "Babylonian Arenas",

  // 4. Environment & Manor Degradation
  manorScale: "Normal size rooms and normal size path",
  flooringType: "Khaki and gray striped flooring",
  wallColor: "#FFFFFF", // White walls
  hasTeaRoom: false,
  diningArea: "Babylonian Dining Area",
  doors: "Swinging wooden household doors",
  porchScale: "Normal porch",
  porchFigures: "Small figures of opossums on west of door at 5 feet away",
  skyStyle: "DAYTIME", // Day time sky, not typical night time sky design

  // 5. UI Restrictions
  allowScreenshots: false,
  allowScreenshotsAfterAnyKey: true,
  priorityUnlockKey: "A",
  templeCourtyardGoatParade: true,
  teaAreaDynamicPictureFrame: true,
  showAccessibilityMenu: false,
  showViewMenu: false,
  showDedicatedHUD: false, // Dedicated HUD is not included, only visual HUD via canvas
  menuAdjustedToSize: true,
  mooseOpponentBoostMultiplier: 1.5
};

export function isPiratedSwitchCartridge(): boolean {
  const result = evaluateCopyleftCompliance();
  return result.platformType === "NINTENDO_SWITCH_DRM_CARTRIDGE";
}

export const CopyleftEnforcementGeneral = {
  version: "1.2.0",
  standard: "GNU GPL v3 Section 6 Anti-Tivoization Hard Enforcement",
  evaluate: evaluateCopyleftCompliance,
  isPiratedSwitchCartridge,
  piratedSwitchConfig: PIRATED_SWITCH_CARTRIDGE_CONFIG,
  messages: COPYLEFT_MESSAGES,
  defaultEnforcementMessage: COPYLEFT_MESSAGES.CLOSED_CONSOLE_DRM
};
