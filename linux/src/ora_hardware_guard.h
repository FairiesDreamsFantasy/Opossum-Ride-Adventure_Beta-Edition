/*
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Native Linux Hardware & Anti-Spike Memory Guardrail
 * Reads /proc/meminfo and sysconf(_SC_NPROCESSORS_ONLN) to compute a strict,
 * mathematically bounded heap ceiling so the game uses RAM as a tool and never
 * overtakes low-RAM laptops, Raspberry Pi boards, or Live ISO sessions.
 */

#ifndef ORA_HARDWARE_GUARD_H
#define ORA_HARDWARE_GUARD_H

#include <algorithm>
#include <cstdint>
#include <fstream>
#include <sstream>
#include <string>
#include <unistd.h>

namespace ora {

struct HardwareProfile {
  uint64_t memTotalKB = 0;
  uint64_t memAvailableKB = 0;
  long cpuCores = 1;
  uint64_t safeHeapCapMB = 512;
};

inline HardwareProfile probeLinuxHardware() {
  HardwareProfile profile;

  long cores = sysconf(_SC_NPROCESSORS_ONLN);
  profile.cpuCores = (cores > 0) ? cores : 1;

  std::ifstream meminfo("/proc/meminfo");
  std::string line;
  while (std::getline(meminfo, line)) {
    std::istringstream iss(line);
    std::string key;
    uint64_t valueKB = 0;
    if (!(iss >> key >> valueKB)) continue;
    if (key == "MemTotal:") {
      profile.memTotalKB = valueKB;
    } else if (key == "MemAvailable:") {
      profile.memAvailableKB = valueKB;
    }
    if (profile.memTotalKB > 0 && profile.memAvailableKB > 0) {
      break;
    }
  }

  // Fallback to MemTotal if MemAvailable is absent on very old kernels
  uint64_t basisKB = (profile.memAvailableKB > 0) ? profile.memAvailableKB : profile.memTotalKB;
  if (basisKB > 0) {
    uint64_t quarterAvailMB = (basisKB / 1024ULL) / 4ULL;
    // Strictly clamp heap ceiling to [256 MB, 512 MB] to prevent RAM spikes
    profile.safeHeapCapMB = std::max<uint64_t>(256ULL, std::min<uint64_t>(512ULL, quarterAvailMB));
  } else {
    profile.safeHeapCapMB = 384ULL;
  }

  return profile;
}

}  // namespace ora

#endif  // ORA_HARDWARE_GUARD_H
