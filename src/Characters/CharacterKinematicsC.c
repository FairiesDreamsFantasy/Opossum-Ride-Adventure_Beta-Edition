#include "CharacterKinematicsC.h"
#include <math.h>

double character_allometric_mass_kg(double shoulder_height_in, double body_length_in) {
    double h = (shoulder_height_in > 12.0) ? shoulder_height_in : 12.0;
    double l = (body_length_in > 18.0) ? body_length_in : 18.0;
    /* Geometric scaling calibrated around ~72" height / 95" length riding opossum */
    double scale = (h / 72.0) * pow(l / 95.0, 1.5);
    return 180.0 * scale;
}

double character_mounted_momentum(double mount_mass_kg, double rider_mass_kg, double velocity_mps) {
    double m_total = ((mount_mass_kg > 1.0) ? mount_mass_kg : 1.0) +
                     ((rider_mass_kg > 0.0) ? rider_mass_kg : 0.0);
    return m_total * velocity_mps;
}
