#ifndef PLUGINS_ZIP_CRC32_KERNEL_H
#define PLUGINS_ZIP_CRC32_KERNEL_H

#include <stddef.h>
#include <stdint.h>

uint32_t zip_crc32_ieee(const uint8_t *data, size_t len, uint32_t initial_crc);

#endif
