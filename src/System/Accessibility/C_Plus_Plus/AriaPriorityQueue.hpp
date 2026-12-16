/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Accessibility ARIA Priority Speech Queue Kernel (C++)
 */

#ifndef OPOSSUM_ARIA_PRIORITY_QUEUE_HPP
#define OPOSSUM_ARIA_PRIORITY_QUEUE_HPP

#include <cstddef>

namespace OpossumRide::Accessibility {

enum class SpeechPriority : int {
    Ambient = 0,
    Navigation = 1,
    CollisionAlert = 2,
    CriticalSystem = 3
};

struct SpeechQueueSlot {
    SpeechPriority priority;
    double scheduledMs;
    bool interrupt;
};

inline bool should_preempt_speech(const SpeechQueueSlot& active, const SpeechQueueSlot& incoming) {
    if (incoming.interrupt && static_cast<int>(incoming.priority) >= static_cast<int>(active.priority)) {
        return true;
    }
    return static_cast<int>(incoming.priority) > static_cast<int>(active.priority);
}

} // namespace OpossumRide::Accessibility

#endif
