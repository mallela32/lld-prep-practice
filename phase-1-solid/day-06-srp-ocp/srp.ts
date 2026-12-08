// Day 6, part 1: Single Responsibility Principle
// BookingService has one reason to change: the booking rules.
// Database, payment and email each sit behind their own interface.

type SeatStatus = "AVAILABLE" | "HELD" | "BOOKED";

interface Seat {
  id: string;
  status: SeatStatus;
  price: number;
}

interface PaymentResult {
  paymentId: string;
}

interface SeatRepository {
  getSeat(seatId: string): Promise<Seat>;
  markBooked(seatId: string, userId: string, paymentId: string): Promise<void>;
}

interface PaymentGateway {
  charge(token: string, amount: number): Promise<PaymentResult>;
  refund(paymentId: string): Promise<void>;
}

interface Notifier {
  send(userId: string, message: string): Promise<void>;
}

class BookingService {
  constructor(
    private seatRepository: SeatRepository,
    private paymentGateway: PaymentGateway,
    private notifier: Notifier,
  ) {}

  async bookSeat(seatId: string, userId: string, token: string): Promise<void> {
    const seat = await this.seatRepository.getSeat(seatId);
    if (seat.status !== "HELD") {
      throw new Error(`Seat ${seatId} is not held`);
    }

    // If the charge throws, nothing below runs, so nothing is saved.
    const payment = await this.paymentGateway.charge(token, seat.price);

    try {
      await this.seatRepository.markBooked(seatId, userId, payment.paymentId);
    } catch (err) {
      // Customer was charged but the booking was not saved: give the money back.
      await this.paymentGateway.refund(payment.paymentId);
      throw err;
    }

    try {
      await this.notifier.send(userId, `Seat ${seatId} is booked`);
    } catch {
      // A failed email must not undo a confirmed booking.
      console.warn(`Could not notify ${userId} about seat ${seatId}`);
    }
  }
}

// ---- Demo with in-memory fakes (this is the testing benefit of SRP) ----
class InMemorySeatRepository implements SeatRepository {
  private seats = new Map<string, Seat>([["A1", { id: "A1", status: "HELD", price: 500 }]]);
  async getSeat(seatId: string): Promise<Seat> {
    const seat = this.seats.get(seatId);
    if (!seat) throw new Error(`Seat ${seatId} not found`);
    return seat;
  }
  async markBooked(seatId: string): Promise<void> {
    (await this.getSeat(seatId)).status = "BOOKED";
  }
}

class FakeGateway implements PaymentGateway {
  async charge(token: string): Promise<PaymentResult> {
    if (token === "tok_fail") throw new Error("Payment declined");
    return { paymentId: `pay_${token}` };
  }
  async refund(): Promise<void> {}
}

class ConsoleNotifier implements Notifier {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[notify ${userId}] ${message}`);
  }
}

async function main() {
  const repo = new InMemorySeatRepository();
  const service = new BookingService(repo, new FakeGateway(), new ConsoleNotifier());

  await service.bookSeat("A1", "u1", "tok_ok");
  console.log("A1 status:", (await repo.getSeat("A1")).status);

  try {
    await service.bookSeat("A1", "u2", "tok_ok");
  } catch (e) {
    console.log("Second booking:", (e as Error).message);
  }
}

main();

export {};
