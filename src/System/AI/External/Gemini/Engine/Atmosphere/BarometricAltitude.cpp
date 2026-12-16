#include <algorithm>
#include <cmath>

namespace gemini::engine::atmosphere {

struct BarometricState {
    double pressure_pa;
    double temperature_k;
    double density_kg_m3;
};

inline BarometricState isa_troposphere_state(double altitude_m) {
    constexpr double kT0 = 288.15;
    constexpr double kP0 = 101325.0;
    constexpr double kL = 0.0065;
    constexpr double kG = 9.80665;
    constexpr double kR = 287.058;

    double h = std::clamp(altitude_m, 0.0, 11000.0);
    double temp_k = kT0 - kL * h;
    double exponent = kG / (kR * kL);
    double pressure_pa = kP0 * std::pow(temp_k / kT0, exponent);
    double density = pressure_pa / (kR * temp_k);
    return {pressure_pa, temp_k, density};
}

} // namespace gemini::engine::atmosphere
