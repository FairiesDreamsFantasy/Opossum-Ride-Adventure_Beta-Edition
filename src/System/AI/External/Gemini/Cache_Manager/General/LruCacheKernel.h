/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Fixed-Size LRU Cache Header
 * Standard ISO C99/C11 Specification
 */

#ifndef OPOSSUM_LRU_CACHE_KERNEL_H
#define OPOSSUM_LRU_CACHE_KERNEL_H

#include <stdint.h>
#include <stddef.h>
#include <stdbool.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef struct LRUNode {
    uint32_t key;
    uint32_t value;
    struct LRUNode *prev;
    struct LRUNode *next;
} LRUNode_t;

typedef struct {
    size_t capacity;
    size_t count;
    LRUNode_t *head;
    LRUNode_t *tail;
    LRUNode_t *nodes;
} FixedLruCache_t;

void gemini_c_lru_init(FixedLruCache_t *cache, LRUNode_t *node_pool, size_t capacity);
bool gemini_c_lru_get(FixedLruCache_t *cache, uint32_t key, uint32_t *value_out);
void gemini_c_lru_put(FixedLruCache_t *cache, uint32_t key, uint32_t value);

#ifdef __cplusplus
}
#endif

#endif /* OPOSSUM_LRU_CACHE_KERNEL_H */
