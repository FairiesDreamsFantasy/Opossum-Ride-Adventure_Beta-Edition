#ifndef WORLD_CLIMATE_C_H
#define WORLD_CLIMATE_C_H

double world_solar_elevation_sin(double day_progress_0_to_1, double axial_tilt_rad);
double world_ambient_temp_c(double base_temp_c, double solar_sin, double altitude_m);

#endif
