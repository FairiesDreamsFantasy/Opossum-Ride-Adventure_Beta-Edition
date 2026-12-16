/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Fixed-Size LRU Cache Implementation
 * Standard ISO C99/C11 Implementation
 */

#include "LruCacheKernel.h"

void gemini_c_lru_init(FixedLruCache_t *cache, LRUNode_t *node_pool, size_t capacity) {
    if (!cache || !node_pool || capacity == 0) return;
    cache->capacity = capacity;
    cache->count = 0;
    cache->head = NULL;
    cache->tail = NULL;
    cache->nodes = node_pool;

    for (size_t i = 0; i < capacity; i++) {
        cache->nodes[i].key = 0;
        cache->nodes[i].value = 0;
        cache->nodes[i].prev = NULL;
        cache->nodes[i].next = NULL;
    }
}

static void remove_node(FixedLruCache_t *cache, LRUNode_t *node) {
    if (node->prev) {
        node->prev->next = node->next;
    } else {
        cache->head = node->next;
    }
    if (node->next) {
        node->next->prev = node->prev;
    } else {
        cache->tail = node->prev;
    }
    node->prev = NULL;
    node->next = NULL;
}

static void add_to_head(FixedLruCache_t *cache, LRUNode_t *node) {
    node->prev = NULL;
    node->next = cache->head;
    if (cache->head) {
        cache->head->prev = node;
    }
    cache->head = node;
    if (!cache->tail) {
        cache->tail = node;
    }
}

bool gemini_c_lru_get(FixedLruCache_t *cache, uint32_t key, uint32_t *value_out) {
    if (!cache) return false;

    for (size_t i = 0; i < cache->count; i++) {
        if (cache->nodes[i].key == key) {
            remove_node(cache, &cache->nodes[i]);
            add_to_head(cache, &cache->nodes[i]);
            if (value_out) *value_out = cache->nodes[i].value;
            return true;
        }
    }
    return false;
}

void gemini_c_lru_put(FixedLruCache_t *cache, uint32_t key, uint32_t value) {
    if (!cache) return;

    for (size_t i = 0; i < cache->count; i++) {
        if (cache->nodes[i].key == key) {
            cache->nodes[i].value = value;
            remove_node(cache, &cache->nodes[i]);
            add_to_head(cache, &cache->nodes[i]);
            return;
        }
    }

    if (cache->count < cache->capacity) {
        LRUNode_t *node = &cache->nodes[cache->count++];
        node->key = key;
        node->value = value;
        add_to_head(cache, node);
    } else if (cache->tail) {
        LRUNode_t *evicted = cache->tail;
        remove_node(cache, evicted);
        evicted->key = key;
        evicted->value = value;
        add_to_head(cache, evicted);
    }
}
