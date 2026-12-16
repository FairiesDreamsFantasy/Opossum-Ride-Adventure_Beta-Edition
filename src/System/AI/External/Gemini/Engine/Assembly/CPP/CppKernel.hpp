/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C++ RAII Resource Management & Bounds Solver Header
 * Standard ISO C++17 Specification
 */

#ifndef OPOSSUM_CPP_KERNEL_HPP
#define OPOSSUM_CPP_KERNEL_HPP

#include <vector>
#include <string>
#include <memory>
#include <stdexcept>

namespace Gemini::CPP {

template <typename T>
class SafeVector {
private:
    std::vector<T> data_;

public:
    SafeVector() = default;
    explicit SafeVector(size_t size, const T& initial = T()) : data_(size, initial) {}

    void push(const T& val) {
        data_.push_back(val);
    }

    [[nodiscard]] const T& at(size_t index) const {
        if (index >= data_.size()) {
            throw std::out_of_range("[SafeVector] Index out of bounds");
        }
        return data_[index];
    }

    [[nodiscard]] T& at(size_t index) {
        if (index >= data_.size()) {
            throw std::out_of_range("[SafeVector] Index out of bounds");
        }
        return data_[index];
    }

    [[nodiscard]] size_t size() const noexcept {
        return data_.size();
    }

    void clear() noexcept {
        data_.clear();
    }
};

class RaiiResourceGuard {
private:
    std::string resourceId_;
    bool isReleased_{false};

public:
    explicit RaiiResourceGuard(std::string id) : resourceId_(std::move(id)) {}
    ~RaiiResourceGuard() {
        release();
    }

    RaiiResourceGuard(const RaiiResourceGuard&) = delete;
    RaiiResourceGuard& operator=(const RaiiResourceGuard&) = delete;

    RaiiResourceGuard(RaiiResourceGuard&& other) noexcept 
        : resourceId_(std::move(other.resourceId_)), isReleased_(other.isReleased_) {
        other.isReleased_ = true;
    }

    void release() noexcept {
        if (!isReleased_) {
            isReleased_ = true;
        }
    }

    [[nodiscard]] const std::string& getId() const noexcept {
        return resourceId_;
    }

    [[nodiscard]] bool isActive() const noexcept {
        return !isReleased_;
    }
};

} // namespace Gemini::CPP

#endif // OPOSSUM_CPP_KERNEL_HPP
