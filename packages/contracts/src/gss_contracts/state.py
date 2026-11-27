"""Máy trạng thái đơn hàng và thanh toán, chỉ dùng để mô tả trạng thái."""
from __future__ import annotations
from enum import StrEnum

class OrderStatus(StrEnum):
    CREATED = "created"
    PENDING_CHECKOUT = "pending_checkout"
    AWAITING_PAYMENT = "awaiting_payment"
    PAYING = "paying"
    REQUIRES_ACTION = "requires_action"
    UNKNOWN = "unknown"
    VERIFYING = "verifying"
    ACTIVE = "active"
    DELIVERED = "delivered"
    REJECTED = "rejected"
    FAILED = "failed"
    REFUNDED = "refunded"

class PaymentStatus(StrEnum):
    INITIATED = "initiated"
    PROCESSING = "processing"
    SUCCEEDED = "succeeded"
    REQUIRES_ACTION = "requires_action"
    DECLINED = "declined"
    ERROR = "error"

O = OrderStatus
P = PaymentStatus
ORDER_TRANSITIONS = {
    O.CREATED: frozenset({O.PENDING_CHECKOUT, O.REJECTED, O.FAILED}),
    O.PENDING_CHECKOUT: frozenset({O.AWAITING_PAYMENT, O.FAILED}),
    O.AWAITING_PAYMENT: frozenset({O.PAYING, O.FAILED}),
    O.PAYING: frozenset({O.VERIFYING, O.REQUIRES_ACTION, O.UNKNOWN, O.FAILED}),
    O.REQUIRES_ACTION: frozenset({O.PAYING, O.FAILED}),
    O.UNKNOWN: frozenset({O.PAYING, O.FAILED}),
    O.VERIFYING: frozenset({O.ACTIVE, O.FAILED}),
    O.ACTIVE: frozenset({O.DELIVERED, O.REFUNDED}),
    O.DELIVERED: frozenset({O.REFUNDED}),
    O.REJECTED: frozenset(),
    O.FAILED: frozenset(),
    O.REFUNDED: frozenset(),
}
PAYMENT_TRANSITIONS = {
    P.INITIATED: frozenset({P.PROCESSING, P.DECLINED, P.ERROR}),
    P.PROCESSING: frozenset({P.SUCCEEDED, P.REQUIRES_ACTION, P.DECLINED, P.ERROR}),
    P.REQUIRES_ACTION: frozenset({P.PROCESSING, P.DECLINED, P.ERROR}),
    P.SUCCEEDED: frozenset(),
    P.DECLINED: frozenset(),
    P.ERROR: frozenset(),
}
TERMINAL_ORDER_STATUSES = frozenset({O.REJECTED, O.FAILED, O.REFUNDED})
DELIVERABLE_ORDER_STATUSES = frozenset({O.ACTIVE})
PENDING_ORDER_STATUSES = frozenset({O.CREATED, O.PENDING_CHECKOUT, O.AWAITING_PAYMENT, O.PAYING, O.REQUIRES_ACTION, O.UNKNOWN, O.VERIFYING})

class IllegalTransition(ValueError):
    def __init__(self, current: str, target: str):
        super().__init__(f"Chuyển trạng thái không hợp lệ: {current} -> {target}")
        self.current = current
        self.target = target

def can_transition(current, target, table=ORDER_TRANSITIONS):
    return target in table.get(current, ())

def assert_transition(current, target, table=ORDER_TRANSITIONS):
    if not can_transition(current, target, table):
        raise IllegalTransition(str(current), str(target))

def is_terminal(status):
    return status in TERMINAL_ORDER_STATUSES

def is_deliverable(status):
    return status in DELIVERABLE_ORDER_STATUSES
