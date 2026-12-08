// Day 7, part 1: Liskov Substitution Principle

type SeatStatus = "AVAILABLE" | "HELD" | "BOOKED";

interface PaymentGatewayResult {
  paymentId: string;
}

// The contract: charge returns a paymentId, or throws "Payment declined".
// refund undoes a charge that already succeeded.
interface PaymentGateway {
  charge(token: string, amount: number): Promise<PaymentGatewayResult>;
  refund(paymentId: string): Promise<void>;
}

interface SeatRepository {
  getStatus(seatId: number): Promise<SeatStatus>;
  markBooked(seatId: number): Promise<void>;
}

class InMemorySeatRepository implements SeatRepository {
  private statuses = new Map<number, SeatStatus>();

  constructor(initial: Array<[number, SeatStatus]>) {
    this.statuses = new Map(initial);
  }

  async getStatus(seatId: number): Promise<SeatStatus> {
    return this.statuses.get(seatId) ?? "AVAILABLE";
  }

  async markBooked(seatId: number): Promise<void> {
    this.statuses.set(seatId, "BOOKED");
  }
}

// Written against the contract only. It never asks "which gateway is this?"
async function bookSeat(
  gateway: PaymentGateway,
  seats: SeatRepository,
  seatId: number,
  token: string,
): Promise<void> {
  const status = await seats.getStatus(seatId);
  if (status !== "HELD") throw new Error(`Seat ${seatId} is not held`);

  // Outside the try: if charge fails, nothing was charged, so nothing to refund.
  const { paymentId } = await gateway.charge(token, 100);

  try {
    await seats.markBooked(seatId);
  } catch (e) {
    await gateway.refund(paymentId); // money was taken but the seat save failed
    throw e;
  }
}

// GOOD child: keeps every promise of PaymentGateway.
class FakeGateway implements PaymentGateway {
  async charge(token: string, amount: number): Promise<PaymentGatewayResult> {
    if (token === "tok_fail") throw new Error("Payment declined"); // allowed: it is in the contract
    return { paymentId: `pay_${token}_${amount}` };
  }
  async refund(paymentId: string): Promise<void> {
    console.log(`refunded ${paymentId}`);
  }
}

// BAD child. Breaks rule 4 (a method made meaningless) and rule 3
// (a failure the contract never mentions). It compiles, but it is not substitutable.
class CashAtVenueGateway implements PaymentGateway {
  async charge(token: string, amount: number): Promise<PaymentGatewayResult> {
    throw new Error("Cash cannot be charged online");
  }
  async refund(paymentId: string): Promise<void> {
    // nothing to refund
  }
}

// FIX: pay-at-venue is not an online payment, so it gets its own flow.
// It never pretends to be a PaymentGateway, and bookSeat stays untouched.
async function reserveSeatPayAtVenue(
  seats: SeatRepository,
  seatId: number,
): Promise<{ paymentStatus: "PENDING_AT_VENUE" }> {
  const status = await seats.getStatus(seatId);
  if (status !== "HELD") throw new Error(`Seat ${seatId} is not held`);
  await seats.markBooked(seatId);
  return { paymentStatus: "PENDING_AT_VENUE" };
}

async function main(): Promise<void> {
  // 1. Good child works.
  const seats = new InMemorySeatRepository([
    [1, "HELD"],
    [2, "HELD"],
    [3, "HELD"],
  ]);
  await bookSeat(new FakeGateway(), seats, 1, "tok_ok");
  console.log("Seat 1:", await seats.getStatus(1)); // BOOKED

  // 2. Bad child breaks the caller; seat 2 stays HELD.
  try {
    await bookSeat(new CashAtVenueGateway(), seats, 2, "tok_ok");
  } catch (e) {
    console.log("Cash as gateway failed:", (e as Error).message);
  }
  console.log("Seat 2:", await seats.getStatus(2)); // HELD

  // 3. Fix: separate flow, bookSeat not edited.
  console.log("Seat 3 result:", await reserveSeatPayAtVenue(seats, 3));
  console.log("Seat 3:", await seats.getStatus(3)); // BOOKED
}

main();
