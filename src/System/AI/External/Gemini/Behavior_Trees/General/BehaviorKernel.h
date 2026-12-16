/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Fast Behavior Tree Evaluator Header
 * Standard ISO C99/C11 Specification
 */

#ifndef OPOSSUM_BEHAVIOR_KERNEL_H
#define OPOSSUM_BEHAVIOR_KERNEL_H

#include <stdint.h>
#include <stdbool.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef enum {
    BT_STATUS_SUCCESS = 0,
    BT_STATUS_FAILURE = 1,
    BT_STATUS_RUNNING = 2
} BTStatus_t;

typedef enum {
    BT_NODE_ACTION = 0,
    BT_NODE_SEQUENCE = 1,
    BT_NODE_SELECTOR = 2
} BTNodeType_t;

typedef struct BTNode {
    BTNodeType_t type;
    int32_t id;
    int32_t (*action_fn)(void *context);
    struct BTNode **children;
    uint32_t child_count;
} BTNode_t;

BTStatus_t gemini_c_bt_evaluate(const BTNode_t *node, void *context);

#ifdef __cplusplus
}
#endif

#endif /* OPOSSUM_BEHAVIOR_KERNEL_H */
