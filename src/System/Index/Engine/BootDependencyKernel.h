/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Deterministic Boot Phase Checksum Kernel (ISO C)
 */

#ifndef OPOSSUM_BOOT_DEPENDENCY_KERNEL_H
#define OPOSSUM_BOOT_DEPENDENCY_KERNEL_H

#include <stdint.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

uint32_t boot_fnv1a_checksum(const char *data, size_t len);
int boot_validate_phase_order(const int *phases, size_t count);

#ifdef __cplusplus
}
#endif

#endif
