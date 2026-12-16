/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Fast Behavior Tree Evaluator Implementation
 * Standard ISO C99/C11 Implementation
 */

#include "BehaviorKernel.h"

BTStatus_t gemini_c_bt_evaluate(const BTNode_t *node, void *context) {
    if (!node) return BT_STATUS_FAILURE;

    switch (node->type) {
        case BT_NODE_ACTION:
            if (node->action_fn) {
                return (BTStatus_t)node->action_fn(context);
            }
            return BT_STATUS_FAILURE;

        case BT_NODE_SEQUENCE:
            for (uint32_t i = 0; i < node->child_count; i++) {
                BTStatus_t s = gemini_c_bt_evaluate(node->children[i], context);
                if (s != BT_STATUS_SUCCESS) {
                    return s;
                }
            }
            return BT_STATUS_SUCCESS;

        case BT_NODE_SELECTOR:
            for (uint32_t i = 0; i < node->child_count; i++) {
                BTStatus_t s = gemini_c_bt_evaluate(node->children[i], context);
                if (s == BT_STATUS_SUCCESS || s == BT_STATUS_RUNNING) {
                    return s;
                }
            }
            return BT_STATUS_FAILURE;

        default:
            return BT_STATUS_FAILURE;
    }
}
