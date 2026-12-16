#include <cstddef>
#include <cstdint>

namespace gemini::engine::optimization {

struct CacheGeometry {
    uint32_t cache_line_bytes;
    uint32_t associativity;
    uint64_t total_bytes;

    uint64_t set_count() const {
        uint64_t denom = static_cast<uint64_t>(cache_line_bytes) * static_cast<uint64_t>(associativity);
        return denom > 0 ? total_bytes / denom : 0;
    }

    uint64_t extract_set_index(uint64_t address) const {
        uint64_t sets = set_count();
        if (sets == 0 || cache_line_bytes == 0) return 0;
        return (address / cache_line_bytes) % sets;
    }
};

} // namespace gemini::engine::optimization
