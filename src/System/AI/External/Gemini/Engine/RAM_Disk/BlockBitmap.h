#ifndef RAM_DISK_BLOCK_BITMAP_H
#define RAM_DISK_BLOCK_BITMAP_H

#include <stdint.h>

static inline void ramdisk_mark_block(uint64_t *bitmap, uint32_t block_idx, int used) {
    uint32_t word = block_idx >> 6;
    uint32_t bit = block_idx & 63U;
    if (used) {
        bitmap[word] |= (1ULL << bit);
    } else {
        bitmap[word] &= ~(1ULL << bit);
    }
}

static inline int ramdisk_is_block_used(const uint64_t *bitmap, uint32_t block_idx) {
    return (int)((bitmap[block_idx >> 6] >> (block_idx & 63U)) & 1ULL);
}

#endif
