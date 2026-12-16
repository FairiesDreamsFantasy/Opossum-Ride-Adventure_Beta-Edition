#ifndef CHROMECAST_BITRATE_LADDER_HPP
#define CHROMECAST_BITRATE_LADDER_HPP

#include <algorithm>
#include <array>
#include <cstdint>

namespace gemini::chromecast {

struct StreamRung {
    uint32_t width;
    uint32_t height;
    uint32_t bitrate_kbps;
    uint32_t fps;
};

class AdaptiveBitrateSelector {
public:
    static constexpr std::array<StreamRung, 5> kLadder{{
        {640, 360, 800, 30},
        {1280, 720, 2500, 30},
        {1920, 1080, 5000, 60},
        {2560, 1440, 10000, 60},
        {3840, 2160, 20000, 60}
    }};

    static StreamRung select_rung(double estimated_kbps, double buffer_seconds, double safety_factor = 0.80) {
        double usable_kbps = std::max(0.0, estimated_kbps) * std::clamp(safety_factor, 0.25, 0.95);
        if (buffer_seconds < 2.0) {
            usable_kbps *= 0.6;
        }
        StreamRung chosen = kLadder[0];
        for (const auto& rung : kLadder) {
            if (static_cast<double>(rung.bitrate_kbps) <= usable_kbps) {
                chosen = rung;
            }
        }
        return chosen;
    }
};

} // namespace gemini::chromecast

#endif
