#include <math.h>

/* Koschmieder meteorological optical range & visual contrast decay over open plains */
double plain_meteorological_contrast(double distance_m, double extinction_per_m) {
    double d = (distance_m > 0.0) ? distance_m : 0.0;
    double b = (extinction_per_m > 1e-6) ? extinction_per_m : 0.00015;
    return exp(-b * d);
}

double plain_wind_fetch_factor(double fetch_km) {
    double f = (fetch_km > 0.05) ? fetch_km : 0.05;
    return 1.0 + 0.14 * log(f + 1.0);
}
