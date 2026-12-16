/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Lotka-Volterra Ecosystem Dynamics (C++)
 */

#ifndef GEMINI_LOTKA_VOLTERRA_KERNEL_HPP
#define GEMINI_LOTKA_VOLTERRA_KERNEL_HPP

namespace OpossumRide::Gemini::Data {

struct PopulationPair {
    double prey;
    double predator;
};

inline PopulationPair step_lotka_volterra_rk4(
    double prey, double predator,
    double alpha, double beta, double delta, double gamma, double dt
) {
    auto dprey = [&](double x, double y) { return (alpha * x) - (beta * x * y); };
    auto dpred = [&](double x, double y) { return (delta * x * y) - (gamma * y); };

    const double k1x = dprey(prey, predator), k1y = dpred(prey, predator);
    const double k2x = dprey(prey + 0.5 * dt * k1x, predator + 0.5 * dt * k1y);
    const double k2y = dpred(prey + 0.5 * dt * k1x, predator + 0.5 * dt * k1y);
    const double k3x = dprey(prey + 0.5 * dt * k2x, predator + 0.5 * dt * k2y);
    const double k3y = dpred(prey + 0.5 * dt * k2x, predator + 0.5 * dt * k2y);
    const double k4x = dprey(prey + dt * k3x, predator + dt * k3y);
    const double k4y = dpred(prey + dt * k3x, predator + dt * k3y);

    double next_prey = prey + (dt / 6.0) * (k1x + 2.0 * k2x + 2.0 * k3x + k4x);
    double next_pred = predator + (dt / 6.0) * (k1y + 2.0 * k2y + 2.0 * k3y + k4y);
    return { next_prey > 0.0 ? next_prey : 0.0, next_pred > 0.0 ? next_pred : 0.0 };
}

} // namespace OpossumRide::Gemini::Data

#endif
