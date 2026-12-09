// Day 8, part 2: Recap. This code works, but it breaks all five SOLID principles.
// Step 1: find one problem per letter (S, O, L, I, D) and say where it is.
// Step 2: refactor it so all five hold.

interface PaymentCharger {
  charge(token: string, amount: number): Promise<string>;
}

interface PaymentRefunder {
  refund(paymentId: string): Promise<void>;
}

interface GetDailySettlementReport {
  getDailySettlementReport(date: string): Promise<string>;
}

interface RotateApiKey {
  rotateApiKey(): Promise<void>;
}

interface SeatRepository {
  getStatus(seatId: number): Promise<SeatStatus>;
  markBooked(seatId: number): Promise<void>;
}
type SeatStatus = "AVAILABLE" | "HELD" | "BOOKED";

interface Notifier {
  sendNotification: (userId: string, message: string) => Promise<void>;
}
class FakeSeatRepository implements SeatRepository {
  constructor(private seats: Map<number, SeatStatus>) {}
  async getStatus(seatId: number): Promise<SeatStatus> {
    return this.seats.get(seatId) ?? "AVAILABLE";
  }
  async markBooked(seatId: number): Promise<void> {
    this.seats.set(seatId, "BOOKED");
  }
}

class EmailNotifier implements Notifier {
  async sendNotification(userId: string, message: string): Promise<void> {
    console.log("sending email");
  }
}

class RazorpayGateway
  implements
    PaymentCharger,
    PaymentRefunder,
    GetDailySettlementReport,
    RotateApiKey
{
  async charge(token: string, amount: number): Promise<string> {
    return `rzp_${token}_${amount}`;
  }
  async refund(paymentId: string): Promise<void> {
    console.log(`refund ${paymentId}`);
  }
  async getDailySettlementReport(date: string): Promise<string> {
    return `report ${date}`;
  }
  async rotateApiKey(): Promise<void> {
    console.log("key rotated");
  }
}

class PayAtVenueGateway implements PaymentRefunder {
  async refund(paymentId: string): Promise<void> {}
}

class BookingService {
  constructor(
    private gateway: PaymentCharger,
    private seatsRepo: SeatRepository,
  ) {}

  async bookSeat(
    seatId: number,
    userId: string,
    token: string,
    channel: Notifier,
  ): Promise<void> {
    if ((await this.seatsRepo.getStatus(seatId)) !== "HELD")
      throw new Error(`Seat ${seatId} is not held`);
    const paymentId = await this.gateway.charge(token, 100);
    await this.seatsRepo.markBooked(seatId);
    await channel.sendNotification(userId, "Email Notification");
    console.log(`LOG booked seat ${seatId} payment ${paymentId}`);
  }
}

async function main() {
  const seats = new Map<number, SeatStatus>([[1, "HELD"]]);
  const fakeRepo = new FakeSeatRepository(seats);
  const paymentGateway = new RazorpayGateway();
  const bookingService = new BookingService(paymentGateway, fakeRepo);
  const emailService = new EmailNotifier();
  try {
    const res = await bookingService.bookSeat(1, "u1", "tok_ok", emailService);
    console.log(res);
  } catch (e) {
    console.log(e);
  }
}
await main();

export {};
