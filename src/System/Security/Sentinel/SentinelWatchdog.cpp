#include <cstdint>

namespace opossum::system::security::sentinel {

class SentinelHeartbeatMonitor {
public:
    explicit SentinelHeartbeatMonitor(uint64_t max_gap_ms)
        : max_gap_ms_(max_gap_ms > 0 ? max_gap_ms : 5000ULL) {}

    bool record_beat(uint64_t now_ms) {
        if (last_beat_ms_ == 0ULL) {
            last_beat_ms_ = now_ms;
            return true;
        }
        if (now_ms < last_beat_ms_) {
            return false; // Clock monotonicity violation
        }
        bool ok = (now_ms - last_beat_ms_) <= max_gap_ms_;
        last_beat_ms_ = now_ms;
        return ok;
    }

private:
    uint64_t max_gap_ms_;
    uint64_t last_beat_ms_ = 0ULL;
};

} // namespace opossum::system::security::sentinel
