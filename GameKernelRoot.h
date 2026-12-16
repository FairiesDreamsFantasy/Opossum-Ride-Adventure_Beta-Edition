#ifndef GAME_KERNEL_ROOT_H
#define GAME_KERNEL_ROOT_H

#include <stddef.h>
#include <stdint.h>

double game_root_sanitize_dt(double raw_dt_s);
double game_root_flush_denormal(double val);
uint32_t game_root_crc32(const uint8_t *buf, size_t len);

#endif
