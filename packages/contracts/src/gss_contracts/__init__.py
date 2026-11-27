"""Các hợp đồng trạng thái dùng chung."""
from .state import (
    OrderStatus, PaymentStatus, ORDER_TRANSITIONS, PAYMENT_TRANSITIONS,
    TERMINAL_ORDER_STATUSES, DELIVERABLE_ORDER_STATUSES, PENDING_ORDER_STATUSES,
    IllegalTransition, can_transition, assert_transition, is_terminal, is_deliverable,
)
