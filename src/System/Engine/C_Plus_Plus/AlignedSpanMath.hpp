#ifndef SYSTEM_ENGINE_SIMD_ALIGN_ALLOC_HPP
#define SYSTEM_ENGINE_SIMD_ALIGN_ALLOC_HPP

#include <cstddef>
#include <cstdint>

namespace opossum::system::engine {

inline constexpr size_t align_up_pow2(size_t value, size_t alignment) {
    if (alignment == 0) return value;
    size_t mask = alignment - 1U;
    return (value + mask) & ~mask;
}

inline bool is_pointer_aligned(const void* ptr, size_t alignment) {
    if (alignment == 0) return true;
    return (reinterpret_cast<uintptr_t>(ptr) & (alignment - 1U)) == 0U;
}

} // namespace opossum::system::engine

#endif
