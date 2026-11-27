"""Tests for state contracts adapted from the original source."""
import pytest
from gss_contracts import OrderStatus as O, PaymentStatus as P
from gss_contracts import ORDER_TRANSITIONS, PAYMENT_TRANSITIONS, assert_transition, can_transition, is_terminal, IllegalTransition

def test_happy_path():
    path = [O.CREATED,O.PENDING_CHECKOUT,O.AWAITING_PAYMENT,O.PAYING,O.VERIFYING,O.ACTIVE,O.DELIVERED]
    for current,target in zip(path,path[1:]):
        assert_transition(current,target)

def test_no_skip_verification():
    with pytest.raises(IllegalTransition):
        assert_transition(O.PAYING,O.DELIVERED)

def test_terminal():
    for status in (O.REJECTED,O.FAILED,O.REFUNDED):
        assert is_terminal(status)
        assert not ORDER_TRANSITIONS[status]

def test_refund():
    assert not is_terminal(O.DELIVERED)
    assert can_transition(O.DELIVERED,O.REFUNDED)

def test_complete():
    assert set(ORDER_TRANSITIONS)==set(O)
    assert set(PAYMENT_TRANSITIONS)==set(P)
