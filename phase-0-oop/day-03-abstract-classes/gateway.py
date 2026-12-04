"""Day 3 in Python: abstract class (ABC) + interface (Protocol) for payment gateways.

Run: python3 phase-0-oop/day-03-abstract-classes/gateway.py
"""

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Protocol


@dataclass(frozen=True)
class PaymentResult:
    payment_id: str


# The contract (Python's "interface"). A class matches it just by having
# these members. It does not have to inherit from it or declare anything.
class PaymentGateway(Protocol):
    name: str

    def charge(self, token: str) -> PaymentResult: ...

    def refund(self, payment_id: str) -> None: ...


# Helper for gateways that share code (the abstract class).
class BaseGateway(ABC):
    name: str

    def charge(self, token: str) -> PaymentResult:  # shared, written once
        if not token:
            raise ValueError("Token required")
        print(f"[{self.name}] charging")
        return self._do_charge(token)

    @abstractmethod
    def _do_charge(self, token: str) -> PaymentResult:
        """Each gateway fills this in. The leading _ means: internal use."""

    @abstractmethod
    def refund(self, payment_id: str) -> None: ...


class MockGateway(BaseGateway):
    name = "Mock"

    def _do_charge(self, token: str) -> PaymentResult:
        if token == "tok_fail":
            raise ValueError("Payment declined")
        return PaymentResult(f"mock_{token}")

    def refund(self, payment_id: str) -> None:
        print("Mock refunded", payment_id)


class StripeGateway(BaseGateway):
    name = "Stripe"

    def _do_charge(self, token: str) -> PaymentResult:
        return PaymentResult(f"stripe_{token}")

    def refund(self, payment_id: str) -> None:
        print("Stripe refunded", payment_id)


# Does NOT inherit from BaseGateway and does not mention PaymentGateway.
# It still matches the Protocol because it has name, charge and refund.
class LegacyGateway:
    name = "Legacy"

    def charge(self, token: str) -> PaymentResult:
        return PaymentResult(f"legacy_{token}")

    def refund(self, payment_id: str) -> None:
        print("Legacy refunded", payment_id)


# Depends only on the contract, not on BaseGateway.
def checkout(gateway: PaymentGateway, token: str) -> None:
    try:
        result = gateway.charge(token)
        print(f"[{gateway.name}] paid, id: {result.payment_id}")
    except ValueError as e:
        print(f"[{gateway.name}] failed: {e}")


if __name__ == "__main__":
    for gateway in [MockGateway(), StripeGateway(), LegacyGateway()]:
        for token in ["123", "tok_fail", ""]:
            checkout(gateway, token)

    # An abstract class cannot be created directly:
    try:
        BaseGateway()  # type: ignore[abstract]
    except TypeError as e:
        print("BaseGateway() ->", e)
