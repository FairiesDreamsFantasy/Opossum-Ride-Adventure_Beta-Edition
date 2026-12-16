#ifndef REGISTRY_RAMDISK_SLAB_HEADER_H
#define REGISTRY_RAMDISK_SLAB_HEADER_H

#include <stdint.h>

typedef struct {
    uint32_t magic;
    uint32_t object_size;
    uint32_t capacity;
    uint32_t free_count;
} RegistrySlabHeader;

static inline int registry_slab_is_valid(const RegistrySlabHeader *hdr) {
    if (!hdr) return 0;
    return hdr->magic == 0x52454753U && hdr->object_size > 0U && hdr->free_count <= hdr->capacity;
}

#endif
