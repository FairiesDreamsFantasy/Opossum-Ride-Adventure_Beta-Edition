#ifndef ENGINE_MOVEMENTS_VERLET_C_H
#define ENGINE_MOVEMENTS_VERLET_C_H

static inline void velocity_verlet_step(
    double *pos,
    double *vel,
    double accel,
    double next_accel,
    double dt
) {
    if (!pos || !vel || dt <= 0.0) return;
    double half_dt = 0.5 * dt;
    *pos += (*vel) * dt + half_dt * accel * dt;
    *vel += half_dt * (accel + next_accel);
}

#endif
