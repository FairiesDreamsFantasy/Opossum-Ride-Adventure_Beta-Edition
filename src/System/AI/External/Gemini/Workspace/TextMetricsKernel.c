/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Gemini Workspace Text Sanitizer & Token Estimator (ISO C)
 */

#include <stddef.h>

size_t gemini_workspace_estimate_tokens(const char *utf8_text, size_t byte_len) {
    if (!utf8_text || byte_len == 0) return 0;
    size_t words = 0;
    int in_word = 0;
    for (size_t i = 0; i < byte_len; i++) {
        char c = utf8_text[i];
        int is_space = (c == ' ' || c == '\n' || c == '\r' || c == '\t');
        if (!is_space && !in_word) {
            words++;
            in_word = 1;
        } else if (is_space) {
            in_word = 0;
        }
    }
    size_t char_est = (byte_len + 3) / 4;
    size_t word_est = words + (words / 3);
    return char_est > word_est ? char_est : word_est;
}
