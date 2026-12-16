#ifndef SYSTEM_ENGINE_ASM_CRC16_H
#define SYSTEM_ENGINE_ASM_CRC16_H

#include <stddef.h>
#include <stdint.h>

static inline uint16_t crc16_ccitt_false(const uint8_t *buf, size_t len) {
    uint16_t crc = 0xFFFFU;
    if (!buf) return crc;
    for (size_t i = 0; i < len; ++i) {
        crc ^= (uint16_t)((uint16_t)buf[i] << 8);
        for (int b = 0; b < 8; ++b) {
            if (crc & 0x8000U) {
                crc = (uint16_t)((crc << 1) ^ 0x1021U);
            } else {
                crc = (uint16_t)(crc << 1);
            }
        }
    }
    return crc;
}

#endif
