#include "GameKernelRoot.h"
#include <math.h>

double game_root_sanitize_dt(double raw_dt_s) {
    if (!isfinite(raw_dt_s) || raw_dt_s <= 0.0) return 1.0 / 60.0;
    if (raw_dt_s > 0.25) return 0.25;
    return raw_dt_s;
}

double game_root_flush_denormal(double val) {
    if (!isfinite(val)) return 0.0;
    return (fabs(val) < 1e-15) ? 0.0 : val;
}

uint32_t game_root_crc32(const uint8_t *buf, size_t len) {
    if (!buf && len > 0) return 0U;
    uint32_t crc = 0xFFFFFFFFU;
    for (size_t i = 0; i < len; ++i) {
        crc ^= (uint32_t)buf[i];
        for (int b = 0; b < 8; ++b) {
            uint32_t mask = (uint32_t)(-(int32_t)(crc & 1U));
            crc = (crc >> 1) ^ (0xEDB88320U & mask);
        }
    }
    return ~crc;
}
