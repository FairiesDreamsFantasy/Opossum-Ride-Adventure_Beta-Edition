/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C++ RAII Resource Management & Bounds Solver Implementation
 * Standard ISO C++17 Implementation
 */

#include "CppKernel.hpp"

namespace Gemini::CPP {

// Explicit template instantiations for game engine data types
template class SafeVector<float>;
template class SafeVector<int>;
template class SafeVector<std::string>;

} // namespace Gemini::CPP
