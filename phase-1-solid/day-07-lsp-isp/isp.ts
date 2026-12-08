// Day 7, part 2: Interface Segregation Principle

interface PaymentGatewayResult {
  paymentId: string;
}

interface Report {
  date: string;
  totalCharged: number;
}

// Used by: checkout (only needs to take money)
interface PaymentCharger {
  charge(token: string, amount: number): Promise<PaymentGatewayResult>;
}

// Used by: the refund flow (only needs to give money back)
interface PaymentRefunder {
  refund(paymentId: string): Promise<void>;
}

// Used by: the nightly finance job
interface SettlementReporter {
  getDailySettlementReport(date: string): Promise<Report>;
}

// Used by: the ops/admin tooling
interface KeyRotator {
  rotateApiKey(): Promise<void>;
}

// A role for clients that need both (e.g. a booking flow that charges, then may refund).
// Composed from the small interfaces, so nothing is duplicated.
interface PaymentGateway extends PaymentCharger, PaymentRefunder {}

// One real class can play all four roles. The split changes what clients SEE,
// not how many classes you write.
class RazorpayLikeGateway
  implements PaymentCharger, PaymentRefunder, SettlementReporter, KeyRotator
{
  async charge(token: string, amount: number): Promise<PaymentGatewayResult> {
    if (token === "tok_fail") throw new Error("Payment declined");
    return { paymentId: `pay_${token}_${amount}` };
  }
  async refund(paymentId: string): Promise<void> {
    console.log(`refunded ${paymentId}`);
  }
  async getDailySettlementReport(date: string): Promise<Report> {
    return { date, totalCharged: 100 };
  }
  async rotateApiKey(): Promise<void> {
    console.log("api key rotated");
  }
}

// Checkout depends on ONE method, so it asks for exactly that.
// Changing rotateApiKey or the report format can never touch this function.
async function checkout(charger: PaymentCharger, token: string): Promise<string> {
  const { paymentId } = await charger.charge(token, 100);
  return paymentId;
}

// The test fake has one method. No `throw "not supported"` stubs, so there is no LSP break.
class FakeCharger implements PaymentCharger {
  async charge(token: string, amount: number): Promise<PaymentGatewayResult> {
    return { paymentId: `fake_${token}_${amount}` };
  }
}

// Satisfies SRP (each interface serves one kind of client, so one reason to change)
// and LSP (every class implements only what it can honestly do, so any
// PaymentCharger works wherever a PaymentCharger is expected).

async function main(): Promise<void> {
  const real = new RazorpayLikeGateway();
  console.log("real :", await checkout(real, "tok_ok"));
  console.log("fake :", await checkout(new FakeCharger(), "tok_ok"));
  console.log("report:", await real.getDailySettlementReport("2026-12-08"));

  const both: PaymentGateway = real; // booking-style client: charge + refund
  const { paymentId } = await both.charge("tok_ok", 100);
  await both.refund(paymentId);
}

main();
