#include <stdint.h>

typedef struct {
    uint32_t major;
    uint32_t minor;
    uint32_t patch;
    int valid;
} SemverTuple;

SemverTuple semver_parse_ascii(const char *s) {
    SemverTuple out = {0, 0, 0, 0};
    if (!s) return out;
    uint32_t parts[3] = {0, 0, 0};
    int idx = 0;
    int saw_digit = 0;
    for (const char *p = s; *p != '\0'; ++p) {
        if (*p >= '0' && *p <= '9') {
            parts[idx] = parts[idx] * 10U + (uint32_t)(*p - '0');
            saw_digit = 1;
        } else if (*p == '.' && idx < 2 && saw_digit) {
            idx++;
            saw_digit = 0;
        } else {
            return out;
        }
    }
    if (idx != 2 || !saw_digit) return out;
    out.major = parts[0];
    out.minor = parts[1];
    out.patch = parts[2];
    out.valid = 1;
    return out;
}

int semver_compare(SemverTuple a, SemverTuple b) {
    if (a.major != b.major) return (a.major > b.major) ? 1 : -1;
    if (a.minor != b.minor) return (a.minor > b.minor) ? 1 : -1;
    if (a.patch != b.patch) return (a.patch > b.patch) ? 1 : -1;
    return 0;
}
