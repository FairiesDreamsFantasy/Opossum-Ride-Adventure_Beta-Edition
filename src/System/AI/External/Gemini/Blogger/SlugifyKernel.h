#ifndef BLOGGER_SLUG_KERNEL_H
#define BLOGGER_SLUG_KERNEL_H

#include <stddef.h>
#include <stdint.h>

size_t blogger_slugify_ascii(const char *title, char *out_slug, size_t cap);
uint32_t blogger_estimate_word_count(const char *body);
double blogger_reading_minutes(uint32_t words, double words_per_minute);

#endif
