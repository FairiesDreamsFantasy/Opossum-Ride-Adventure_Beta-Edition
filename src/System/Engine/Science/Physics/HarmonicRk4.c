#include <math.h>

/* Classical RK4 integrator for harmonic spring-damper acceleration */
void rk4_spring_step(
    double *x,
    double *v,
    double k_stiffness,
    double c_damping,
    double mass,
    double dt
) {
    if (!x || !v || mass <= 0.0 || dt <= 0.0) return;
    double inv_m = 1.0 / mass;

    double x1 = *x;
    double v1 = *v;
    double a1 = (-k_stiffness * x1 - c_damping * v1) * inv_m;

    double x2 = *x + 0.5 * dt * v1;
    double v2 = *v + 0.5 * dt * a1;
    double a2 = (-k_stiffness * x2 - c_damping * v2) * inv_m;

    double x3 = *x + 0.5 * dt * v2;
    double v3 = *v + 0.5 * dt * a2;
    double a3 = (-k_stiffness * x3 - c_damping * v3) * inv_m;

    double x4 = *x + dt * v3;
    double v4 = *v + dt * a3;
    double a4 = (-k_stiffness * x4 - c_damping * v4) * inv_m;

    *x += (dt / 6.0) * (v1 + 2.0 * v2 + 2.0 * v3 + v4);
    *v += (dt / 6.0) * (a1 + 2.0 * a2 + 2.0 * a3 + a4);
}
