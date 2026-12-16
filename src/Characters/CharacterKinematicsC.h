#ifndef CHARACTERS_KINEMATICS_C_H
#define CHARACTERS_KINEMATICS_C_H

double character_allometric_mass_kg(double shoulder_height_in, double body_length_in);
double character_mounted_momentum(double mount_mass_kg, double rider_mass_kg, double velocity_mps);

#endif
