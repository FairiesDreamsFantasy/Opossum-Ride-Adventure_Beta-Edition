#include <cstdint>

namespace gemini::visuals::resolution {

struct FramebufferBudget {
    uint64_t width;
    uint64_t height;
    uint64_t total_pixels;
    uint64_t rgba16f_bytes;
};

inline FramebufferBudget compute_1024k_budget(double aspect_ratio = 16.0 / 9.0) {
    constexpr uint64_t kWidth = 1048576ULL;
    uint64_t height = static_cast<uint64_t>(static_cast<double>(kWidth) / (aspect_ratio > 0.1 ? aspect_ratio : 1.7777778));
    uint64_t pixels = kWidth * height;
    return {kWidth, height, pixels, pixels * 8ULL};
}

} // namespace gemini::visuals::resolution
