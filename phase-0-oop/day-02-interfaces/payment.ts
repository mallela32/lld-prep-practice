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

class MockGateway implements PaymentGateway {
  readonly name = "Mock";

  async charge(token: string): Promise<PaymentResult> {
    if (token === "tok_fail") {
      throw new Error("Payment declined");
    }
    return { paymentId: `mock_${token}` };
  }

  async refund(paymentId: string): Promise<void> {
    console.log("Mock refunded", paymentId);
  }
}

class FakeRazorpayGateway implements PaymentGateway {
  readonly name = "Razorpay";

  async charge(token: string): Promise<PaymentResult> {
    console.log("Razorpay charging", token);
    if (token === "tok_fail") {
      throw new Error("Razorpay: card declined");
    }
    return { paymentId: `rzp_${token}` };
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
  for (const gateway of [new MockGateway(), new FakeRazorpayGateway()]) {
    await checkout(gateway, "123");
    await checkout(gateway, "tok_fail");
  }
}

main();

export {};
