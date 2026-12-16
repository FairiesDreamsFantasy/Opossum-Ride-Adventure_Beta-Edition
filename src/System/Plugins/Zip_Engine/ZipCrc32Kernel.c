#include "ZipCrc32Kernel.h"

uint32_t zip_crc32_ieee(const uint8_t *data, size_t len, uint32_t initial_crc) {
    if (!data && len > 0) return initial_crc;
    uint32_t crc = ~initial_crc;
    for (size_t i = 0; i < len; ++i) {
        crc ^= (uint32_t)data[i];
        for (int b = 0; b < 8; ++b) {
            uint32_t mask = (uint32_t)(-(int32_t)(crc & 1U));
            crc = (crc >> 1) ^ (0xEDB88320U & mask);
        }
    }
    return ~crc;
}
