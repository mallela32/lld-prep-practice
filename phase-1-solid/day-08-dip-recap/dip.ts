// Day 8, part 1: Dependency Inversion Principle

type SeatStatus = "AVAILABLE" | "HELD" | "BOOKED";

interface PaymentGatewayResult {
  paymentId: string;
}

// Owned by the booking side: these say exactly what BookingService needs.
// Razorpay, Stripe and the test fake adapt to them, not the other way round.
interface PaymentCharger {
  charge(token: string, amount: number): Promise<PaymentGatewayResult>;
}
interface PaymentRefunder {
  refund(paymentId: string): Promise<void>;
}
// The role BookingService needs: charge, and undo the charge if saving fails.
interface PaymentGateway extends PaymentCharger, PaymentRefunder {}

interface SeatRepository {
  getStatus(seatId: number): Promise<SeatStatus>;
  markBooked(seatId: number): Promise<void>;
}

// ---- Low-level details (vendors and storage) ----

class RazorpayGateway implements PaymentGateway {
  async charge(token: string, amount: number): Promise<PaymentGatewayResult> {
    console.log(`[razorpay] REAL CHARGE ${amount}`);
    return { paymentId: `rzp_${token}` };
  }
  async refund(paymentId: string): Promise<void> {
    console.log(`[razorpay] refund ${paymentId}`);
  }
}

class StripeGateway implements PaymentGateway {
  async charge(token: string, amount: number): Promise<PaymentGatewayResult> {
    console.log(`[stripe] REAL CHARGE ${amount}`);
    return { paymentId: `stp_${token}` };
  }
  async refund(paymentId: string): Promise<void> {
    console.log(`[stripe] refund ${paymentId}`);
  }
}

class InMemorySeatRepository implements SeatRepository {
  constructor(private statuses: Map<number, SeatStatus>) {}
  async getStatus(seatId: number): Promise<SeatStatus> {
    return this.statuses.get(seatId) ?? "AVAILABLE";
  }
  async markBooked(seatId: number): Promise<void> {
    this.statuses.set(seatId, "BOOKED");
  }
}

// ---- BAD: the high-level class names the vendor and creates it inside ----
// Moving to Stripe means editing this class, and a test would hit the real vendor.
class BadBookingService {
  private gateway = new RazorpayGateway();
  async bookSeat(seatId: number, amount: number, token: string) {
    return this.gateway.charge(token, amount);
  }
}

// ---- GOOD: the high-level class depends only on the contracts above ----
class BookingService {
  constructor(
    private gateway: PaymentGateway,
    private seatRepository: SeatRepository,
  ) {}

  async bookSeat(seatId: number, amount: number, token: string): Promise<string> {
    const status = await this.seatRepository.getStatus(seatId);
    if (status !== "HELD") throw new Error(`Seat ${seatId} is not held`);

    // Outside the try: if charge fails nothing was charged, so nothing to refund.
    const { paymentId } = await this.gateway.charge(token, amount);
    try {
      await this.seatRepository.markBooked(seatId);
      return paymentId;
    } catch (e) {
      await this.gateway.refund(paymentId); // money taken, seat not saved
      throw e;
    }
  }
}

// ---- Test doubles: no vendor, no database ----

class FakeGateway implements PaymentGateway {
  calls: string[] = [];
  async charge(token: string, amount: number): Promise<PaymentGatewayResult> {
    this.calls.push(`charge ${amount}`);
    return { paymentId: `fake_${token}` };
  }
  async refund(paymentId: string): Promise<void> {
    this.calls.push(`refund ${paymentId}`);
  }
}

class FailingSeatRepository implements SeatRepository {
  async getStatus(): Promise<SeatStatus> {
    return "HELD";
  }
  async markBooked(): Promise<void> {
    throw new Error("db down");
  }
}

// ---- Composition root: the ONLY place that names concrete classes ----
async function main(): Promise<void> {
  // 1. The bad version: even a "test" would hit the real vendor.
  await new BadBookingService().bookSeat(1, 250, "tok_a");

  // 2. Good version, wired with Razorpay.
  const seats = new InMemorySeatRepository(new Map<number, SeatStatus>([[1, "HELD"], [2, "HELD"]]));
  const onRazorpay = new BookingService(new RazorpayGateway(), seats);
  console.log("paid with:", await onRazorpay.bookSeat(1, 250, "tok_a"));

  // 3. Switch to Stripe: ONE line changes here; BookingService is untouched.
  const onStripe = new BookingService(new StripeGateway(), seats);
  console.log("paid with:", await onStripe.bookSeat(2, 300, "tok_b"));

  // 4. Unit test with fakes: seat save fails, so the fake must record a refund.
  const fake = new FakeGateway();
  const failing = new BookingService(fake, new FailingSeatRepository());
  try {
    await failing.bookSeat(3, 100, "tok_c");
  } catch (e) {
    console.log("error rethrown:", (e as Error).message);
  }
  console.log("fake calls:", fake.calls);
}

main();
