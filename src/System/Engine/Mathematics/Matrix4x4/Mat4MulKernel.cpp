#include <array>
#include <cmath>

namespace opossum::system::engine::math {

struct Mat4 {
    std::array<double, 16> m{};

    static Mat4 identity() {
        Mat4 out{};
        out.m[0] = out.m[5] = out.m[10] = out.m[15] = 1.0;
        return out;
    }

    static Mat4 multiply(const Mat4& a, const Mat4& b) {
        Mat4 out{};
        for (int row = 0; row < 4; ++row) {
            for (int col = 0; col < 4; ++col) {
                double sum = 0.0;
                for (int k = 0; k < 4; ++k) {
                    sum += a.m[row * 4 + k] * b.m[k * 4 + col];
                }
                out.m[row * 4 + col] = sum;
            }
        }
        return out;
    }
};

} // namespace opossum::system::engine::math
