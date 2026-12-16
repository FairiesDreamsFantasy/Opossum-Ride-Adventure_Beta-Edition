#include "SlugifyKernel.h"
#include <ctype.h>

size_t blogger_slugify_ascii(const char *title, char *out_slug, size_t cap) {
    if (!title || !out_slug || cap == 0) return 0;
    size_t w = 0;
    int prev_dash = 1;
    for (size_t i = 0; title[i] != '\0' && w + 1 < cap; ++i) {
        unsigned char ch = (unsigned char)title[i];
        if (isalnum(ch)) {
            out_slug[w++] = (char)tolower(ch);
            prev_dash = 0;
        } else if (!prev_dash) {
            out_slug[w++] = '-';
            prev_dash = 1;
        }
    }
    if (w > 0 && out_slug[w - 1] == '-') {
        --w;
    }
    out_slug[w] = '\0';
    return w;
}

uint32_t blogger_estimate_word_count(const char *body) {
    if (!body) return 0;
    uint32_t words = 0;
    int in_word = 0;
    for (size_t i = 0; body[i] != '\0'; ++i) {
        if (isspace((unsigned char)body[i])) {
            in_word = 0;
        } else if (!in_word) {
            in_word = 1;
            ++words;
        }
    }
    return words;
}

double blogger_reading_minutes(uint32_t words, double words_per_minute) {
    double wpm = (words_per_minute > 10.0) ? words_per_minute : 220.0;
    return (double)words / wpm;
}
