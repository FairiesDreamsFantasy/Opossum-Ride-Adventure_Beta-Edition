#include <stddef.h>
#include <stdint.h>

/* Fixed-size virtual RAM-disk sector Fletcher-32 checksum */
uint32_t ramdisk_sector_fletcher32(const uint16_t *words, size_t word_count) {
    uint32_t sum1 = 0xFFFFU;
    uint32_t sum2 = 0xFFFFU;
    size_t idx = 0;
    while (word_count > 0) {
        size_t block = (word_count > 359U) ? 359U : word_count;
        word_count -= block;
        for (size_t i = 0; i < block; ++i) {
            sum1 += words[idx++];
            sum2 += sum1;
        }
        sum1 = (sum1 & 0xFFFFU) + (sum1 >> 16);
        sum2 = (sum2 & 0xFFFFU) + (sum2 >> 16);
    }
    sum1 = (sum1 & 0xFFFFU) + (sum1 >> 16);
    sum2 = (sum2 & 0xFFFFU) + (sum2 >> 16);
    return (sum2 << 16) | sum1;
}
