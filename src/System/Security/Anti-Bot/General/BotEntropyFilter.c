#include <math.h>
#include <stddef.h>

/* Inter-event timing variance analyzer to distinguish human cadence from robotic fixed-dt polling */
double input_cadence_stddev_ms(const double *intervals_ms, size_t count) {
    if (!intervals_ms || count < 2) return 0.0;
    double mean = 0.0;
    for (size_t i = 0; i < count; ++i) {
        mean += intervals_ms[i];
    }
    mean /= (double)count;

    double var_sum = 0.0;
    for (size_t i = 0; i < count; ++i) {
        double d = intervals_ms[i] - mean;
        var_sum += d * d;
    }
    return sqrt(var_sum / (double)(count - 1));
}

int is_suspiciously_uniform(const double *intervals_ms, size_t count, double min_human_stddev_ms) {
    if (count < 4) return 0;
    return input_cadence_stddev_ms(intervals_ms, count) < min_human_stddev_ms;
}
