#ifndef CHARACTERS_GEESE_GAGGLE_V_FORMATION_HPP
#define CHARACTERS_GEESE_GAGGLE_V_FORMATION_HPP

#include <cmath>

namespace opossum::characters::geese {

/* Optimal V-formation wingtip upwash drag reduction ~18% near optimal spanwise spacing */
inline double v_formation_drag_factor(double lateral_offset_spans) {
    double optimal = 0.785; // ~pi/4 wingtip vortex upwash peak
    double delta = lateral_offset_spans - optimal;
    double benefit = 0.18 * std::exp(-6.0 * delta * delta);
    return 1.0 - benefit;
}

} // namespace opossum::characters::geese

#endif
