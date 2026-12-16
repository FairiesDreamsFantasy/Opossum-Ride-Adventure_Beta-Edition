/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Components Menu Grid Geometry (C++)
 */

#include <algorithm>

namespace OpossumRide::Gemini::Components {

inline int compute_menu_grid_columns(int viewport_width_px, int min_tile_px, int max_cols) {
    const int safe_w = std::max(320, viewport_width_px);
    const int safe_tile = std::max(120, min_tile_px);
    const int cols = safe_w / safe_tile;
    return std::max(1, std::min(max_cols > 0 ? max_cols : 4, cols));
}

} // namespace OpossumRide::Gemini::Components
