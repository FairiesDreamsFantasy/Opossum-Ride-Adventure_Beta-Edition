#include <math.h>

/* Kelvin-Voigt viscoelastic forest humus/peat damping & stride absorption */
double humus_peat_absorption_force(double compression_m, double vel_mps, double k_stiff, double c_damp) {
    double x = (compression_m > 0.0) ? compression_m : 0.0;
    return k_stiff * x + c_damp * vel_mps;
}
