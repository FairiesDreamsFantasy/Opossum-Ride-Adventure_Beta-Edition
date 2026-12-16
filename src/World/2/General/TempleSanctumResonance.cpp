#include <cmath>

namespace opossum::world::world2 {

/* World 2 Temple Foyer 40-ft (12.192 m) ceiling acoustic Sabine RT60 estimator */
inline double temple_foyer_rt60_seconds(double width_ft = 3000.0, double length_ft = 3000.0, double height_ft = 40.0) {
    constexpr double kFtToM = 0.3048;
    double w = width_ft * kFtToM;
    double l = length_ft * kFtToM;
    double h = height_ft * kFtToM;
    double volume = w * l * h;
    double area = 2.0 * (w * l + w * h + l * h);
    double sabin_absorption = area * 0.045; // Stone + checkerboard marble/slate tile
    return (0.161 * volume) / (sabin_absorption > 1.0 ? sabin_absorption : 1.0);
}

} // namespace opossum::world::world2
