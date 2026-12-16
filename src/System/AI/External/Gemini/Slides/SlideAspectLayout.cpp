#include <algorithm>
#include <cmath>

namespace gemini::slides {

struct ViewportRect {
    double width;
    double height;
    double offset_x;
    double offset_y;
};

inline ViewportRect fit_aspect_ratio(double container_w, double container_h, double target_aspect) {
    double safe_w = std::max(1.0, container_w);
    double safe_h = std::max(1.0, container_h);
    double aspect = std::max(0.1, target_aspect);
    double current_aspect = safe_w / safe_h;

    if (current_aspect > aspect) {
        double fitted_w = safe_h * aspect;
        return {fitted_w, safe_h, (safe_w - fitted_w) * 0.5, 0.0};
    }
    double fitted_h = safe_w / aspect;
    return {safe_w, fitted_h, 0.0, (safe_h - fitted_h) * 0.5};
}

} // namespace gemini::slides
