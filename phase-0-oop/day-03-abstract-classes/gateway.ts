// Day 3: abstract classes vs interfaces.
// Write everything in this file (copy the PaymentResult and PaymentGateway
// interfaces from day-02-interfaces/payment.ts so this file stands alone).
//
// TODO 1: interface PaymentResult and interface PaymentGateway (as on Day 2)
// TODO 2: abstract class BaseGateway implements PaymentGateway
//         - abstract readonly name
//         - shared charge(token): throw "Token required" if the token is empty,
//           log "[name] charging", call the abstract doCharge(token), return its result
//         - abstract doCharge(token) (protected: only subclasses use it)
//         - abstract refund(paymentId)
// TODO 3: class MockGateway extends BaseGateway   ("tok_fail" -> "Payment declined")
// TODO 4: class StripeGateway extends BaseGateway (returns id "stripe_<token>")
// TODO 5: checkout(gateway: PaymentGateway, token) exactly as before
// TODO 6: run checkout with both gateways, using tokens "123", "tok_fail" and ""
//
// Run: npx tsx phase-0-oop/day-03-abstract-classes/gateway.ts
// Day 2: abstraction and interfaces.
// Run: npx tsx phase-0-oop/day-02-interfaces/payment.ts

interface PaymentResult {
  paymentId: string;
}

// The contract: what ANY gateway must provide (inputs, outputs, no code).
interface PaymentGateway {
  readonly name: string;
  charge(token: string): Promise<PaymentResult>;
  refund(paymentId: string): Promise<void>;
}

abstract class BaseGateway implements PaymentGateway {
  abstract readonly name: string;
  async charge(token: string): Promise<PaymentResult> {
    if (token === "") {
      throw new Error("Token is required");
    }
    return this.doCharge(token);
  }
  protected abstract doCharge(token: string): Promise<PaymentResult>;
  abstract refund(token: string): Promise<void>;
}

class MockGateway extends BaseGateway {
  readonly name = "Mock";

  async doCharge(token: string): Promise<PaymentResult> {
    if (token === "tok_fail") {
      throw new Error("Payment declined");
    }
    return { paymentId: `mock_${token}` };
  }

  async refund(paymentId: string): Promise<void> {
    console.log("Mock refunded", paymentId);
  }
}

class FakeRazorpayGateway extends BaseGateway {
  readonly name = "Razorpay";

  async doCharge(token: string): Promise<PaymentResult> {
    if (token === "tok_fail") {
      throw new Error("Payment declined");
    }
    return { paymentId: `mock_${token}` };
  }

  async refund(paymentId: string): Promise<void> {
    console.log("Razorpay refunded", paymentId);
  }
}

class StripeGateway extends BaseGateway {
  readonly name = "Stripe";
  async doCharge(token: string): Promise<PaymentResult> {
    if (token === "tok_fail") {
      throw new Error("Payment declined");
    }
    return { paymentId: `mock_${token}` };
  }

  async refund(paymentId: string): Promise<void> {
    console.log("Razorpay refunded", paymentId);
  }
}

// Depends only on the interface. It does not know which gateway it gets.
async function checkout(gateway: PaymentGateway, token: string) {
  try {
    const result = await gateway.charge(token);
    console.log(`[${gateway.name}] paid, id:`, result.paymentId);
  } catch (e) {
    console.log(`[${gateway.name}] failed:`, (e as Error).message);
  }
}

async function main() {
  for (const gateway of [
    new MockGateway(),
    new FakeRazorpayGateway(),
    new StripeGateway(),
  ]) {
    await checkout(gateway, "123");
    await checkout(gateway, "tok_fail");
  }
}

main();

export {};
