#ifndef SECURITY_POST_QUANTUM_LATTICE_RING_POLY_HPP
#define SECURITY_POST_QUANTUM_LATTICE_RING_POLY_HPP

#include <array>
#include <cstddef>
#include <cstdint>

namespace opossum::system::security::pq {

template <int32_t Q = 3329>
struct LatticePoly256 {
    std::array<int32_t, 256> coeffs{};

    static int32_t mod_q(int32_t v) {
        int32_t r = v % Q;
        return r < 0 ? (r + Q) : r;
    }

    static LatticePoly256 add(const LatticePoly256& a, const LatticePoly256& b) {
        LatticePoly256 out{};
        for (std::size_t i = 0; i < 256; ++i) {
            out.coeffs[i] = mod_q(a.coeffs[i] + b.coeffs[i]);
        }
        return out;
    }

    static LatticePoly256 sub(const LatticePoly256& a, const LatticePoly256& b) {
        LatticePoly256 out{};
        for (std::size_t i = 0; i < 256; ++i) {
            out.coeffs[i] = mod_q(a.coeffs[i] - b.coeffs[i]);
        }
        return out;
    }
};

} // namespace opossum::system::security::pq

#endif
