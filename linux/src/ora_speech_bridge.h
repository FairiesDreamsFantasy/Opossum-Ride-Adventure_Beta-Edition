/*
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Native Linux Speech-Dispatcher C ABI Bridge
 * Uses POSIX dlopen("libspeechd.so.2") so the native ELF binary remains 100%
 * portable across Debian, Linux Mint MATE/LMDE, Raspberry Pi OS, Fedora, and
 * Arch without fragile link-time shared-library failures.
 *
 * Configures Speech-Dispatcher for English Received Pronunciation (en-gb-x-rp)
 * and English UK (en-GB) targeting Female 5 -> Female 4 synthesis voices on
 * espeak-ng, with valid SPDVoiceType fallback (FEMALE3 -> FEMALE2 -> FEMALE1),
 * while keeping Orca's Insert+S 100% untouched.
 */

#ifndef ORA_SPEECH_BRIDGE_H
#define ORA_SPEECH_BRIDGE_H

#include <dlfcn.h>
#include <string>

namespace ora {

// Matches upstream <speech-dispatcher/spd_types.h> SPDVoiceType enum values
enum OraSpdVoiceType : int {
  ORA_SPD_MALE1 = 1,
  ORA_SPD_FEMALE1 = 2,
  ORA_SPD_MALE2 = 3,
  ORA_SPD_FEMALE2 = 4,
  ORA_SPD_MALE3 = 5,
  ORA_SPD_FEMALE3 = 6
};

enum OraSpdConnectionMode : int {
  ORA_SPD_MODE_SINGLE = 0,
  ORA_SPD_MODE_THREADED = 1
};

struct SpeechBridgeStatus {
  bool libraryLoaded = false;
  bool daemonConnected = false;
  bool englishRpConfigured = false;
  std::string detail;
};

class NativeSpeechBridge {
 public:
  NativeSpeechBridge() = default;
  ~NativeSpeechBridge() { close(); }

  NativeSpeechBridge(const NativeSpeechBridge &) = delete;
  NativeSpeechBridge &operator=(const NativeSpeechBridge &) = delete;

  SpeechBridgeStatus initializeEnglishRP() {
    SpeechBridgeStatus st;

    const char *candidates[] = {"libspeechd.so.2", "libspeechd.so"};
    for (const char *libName : candidates) {
      handle_ = dlopen(libName, RTLD_LAZY | RTLD_LOCAL);
      if (handle_) break;
    }

    if (!handle_) {
      st.detail = "libspeechd.so.2 not installed (browser WebSpeech fallback active)";
      return st;
    }
    st.libraryLoaded = true;

    using FnOpen = void *(*)(const char *, const char *, const char *, int);
    using FnSetStr = int (*)(void *, const char *);
    using FnSetVoice = int (*)(void *, int);
    using FnCancel = int (*)(void *);
    using FnClose = void (*)(void *);

    auto fnOpen = reinterpret_cast<FnOpen>(dlsym(handle_, "spd_open"));
    auto fnSetModule = reinterpret_cast<FnSetStr>(dlsym(handle_, "spd_set_output_module"));
    auto fnSetLang = reinterpret_cast<FnSetStr>(dlsym(handle_, "spd_set_language"));
    auto fnSetSynthVoice = reinterpret_cast<FnSetStr>(dlsym(handle_, "spd_set_synthesis_voice"));
    auto fnSetVoice = reinterpret_cast<FnSetVoice>(dlsym(handle_, "spd_set_voice_type"));
    fnCancel_ = reinterpret_cast<FnCancel>(dlsym(handle_, "spd_cancel"));
    fnClose_ = reinterpret_cast<FnClose>(dlsym(handle_, "spd_close"));

    if (!fnOpen || !fnClose_) {
      st.detail = "libspeechd loaded but required ABI symbols unavailable";
      close();
      return st;
    }

    conn_ = fnOpen("opossum-ride-adventure", "main", nullptr, ORA_SPD_MODE_SINGLE);
    if (!conn_) {
      st.detail = "libspeechd loaded; speech-dispatcher daemon inactive in current session";
      close();
      return st;
    }
    st.daemonConnected = true;

    bool configured = true;
    if (fnSetModule) {
      fnSetModule(conn_, "espeak-ng");
    }
    if (fnSetLang) {
      if (fnSetLang(conn_, "en-gb-x-rp") != 0) {
        configured = (fnSetLang(conn_, "en-GB") == 0);
      }
    }

    const char *selectedVoiceLabel = "FEMALE5";
    bool synthVoiceMatched = false;
    if (fnSetSynthVoice) {
      constexpr const char *kPreferredSynthVoices[] = {
        "English (Received Pronunciation)+Female5",
        "en-gb-x-rp+f5",
        "English (Received Pronunciation)+Female4",
        "en-gb-x-rp+f4",
        "English (Great Britain)+Female5",
        "en-gb+f5",
        "English (Great Britain)+Female4",
        "en-gb+f4"
      };
      for (const char *voiceName : kPreferredSynthVoices) {
        if (fnSetSynthVoice(conn_, voiceName) == 0) {
          selectedVoiceLabel = voiceName;
          synthVoiceMatched = true;
          break;
        }
      }
    }

    if (!synthVoiceMatched && fnSetVoice) {
      constexpr OraSpdVoiceType kPreferredFemaleVoices[] = {
        ORA_SPD_FEMALE3,
        ORA_SPD_FEMALE2,
        ORA_SPD_FEMALE1
      };
      constexpr const char *kPreferredFemaleLabels[] = {
        "FEMALE3",
        "FEMALE2",
        "FEMALE1"
      };
      for (size_t i = 0; i < 3; ++i) {
        if (fnSetVoice(conn_, kPreferredFemaleVoices[i]) == 0) {
          selectedVoiceLabel = kPreferredFemaleLabels[i];
          break;
        }
      }
    }

    st.englishRpConfigured = configured;
    st.detail = configured
        ? (std::string("libspeechd connected & primed for English RP/UK (") +
           selectedVoiceLabel + ") via espeak-ng")
        : "libspeechd connected (default voice active)";
    return st;
  }

  void cancelActiveSpeech() {
    if (conn_ && fnCancel_) {
      fnCancel_(conn_);
    }
  }

  void close() {
    if (conn_ && fnClose_) {
      fnClose_(conn_);
      conn_ = nullptr;
    }
    if (handle_) {
      dlclose(handle_);
      handle_ = nullptr;
    }
    fnCancel_ = nullptr;
    fnClose_ = nullptr;
  }

 private:
  using FnCancel = int (*)(void *);
  using FnClose = void (*)(void *);

  void *handle_ = nullptr;
  void *conn_ = nullptr;
  FnCancel fnCancel_ = nullptr;
  FnClose fnClose_ = nullptr;
};

}  // namespace ora

#endif  // ORA_SPEECH_BRIDGE_H
