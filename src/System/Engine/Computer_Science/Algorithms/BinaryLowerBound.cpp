#include <cstddef>
#include <vector>

namespace opossum::system::engine::cs {

inline int binary_search_lower_bound(const std::vector<double>& sorted, double target) {
    size_t lo = 0;
    size_t hi = sorted.size();
    while (lo < hi) {
        size_t mid = lo + (hi - lo) / 2;
        if (sorted[mid] < target) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    return static_cast<int>(lo);
}

} // namespace opossum::system::engine::cs
