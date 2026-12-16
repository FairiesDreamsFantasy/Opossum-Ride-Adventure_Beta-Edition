/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Shopping Cart & Play Books Precision Ledger (C++)
 */

#include <cstdint>

namespace OpossumRide::Gemini::Commerce {

inline int64_t compute_total_cents(int64_t unit_cents, int32_t qty, int32_t discount_bps) {
    if (unit_cents <= 0 || qty <= 0) return 0;
    const int64_t gross = unit_cents * static_cast<int64_t>(qty);
    const int64_t bps = discount_bps < 0 ? 0 : (discount_bps > 10000 ? 10000 : discount_bps);
    return (gross * (10000 - bps)) / 10000;
}

} // namespace OpossumRide::Gemini::Commerce
