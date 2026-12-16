#include <math.h>
#include <stdint.h>

/* 24"x24" (2 ft x 2 ft) black-and-green checkerboard parity inside 3000x3000 ft Temple Entrance Foyer */
int32_t temple_foyer_checker_parity(double x_ft, double y_ft) {
    int64_t ix = (int64_t)floor(x_ft / 2.0);
    int64_t iy = (int64_t)floor(y_ft / 2.0);
    return (int32_t)((ix + iy) & 1LL); /* 0 = Black, 1 = Green */
}

/* East Temple Entrance Foyer exit archway: X = 7000, Y in [1490, 1510] */
int32_t temple_is_east_exit_archway(double x_ft, double y_ft) {
    return (x_ft >= 6995.0 && y_ft >= 1490.0 && y_ft <= 1510.0) ? 1 : 0;
}
