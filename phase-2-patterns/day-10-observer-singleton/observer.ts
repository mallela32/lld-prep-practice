// Day 10, part 1: Observer pattern

class SeatBooked {
  constructor(readonly seatId: string) {}
}

interface SeatBookedListener {
  onSeatBooked: (event: SeatBooked) => Promise<void>;
}

interface SeatBookedPublisher {
  subscribe: (listener: SeatBookedListener) => void;
  unsubscribe: (listener: SeatBookedListener) => void;
  publish: (event: SeatBooked) => Promise<void>;
}

class SeatBookedHub implements SeatBookedPublisher {
  private listeners: SeatBookedListener[] = [];

  subscribe(listener: SeatBookedListener): void {
    this.listeners.push(listener);
  }

  unsubscribe(listener: SeatBookedListener): void {
    this.listeners = this.listeners.filter((l) => l !== listener);
  }

  async publish(event: SeatBooked): Promise<void> {
    const results = await Promise.allSettled(
      this.listeners.map((l) => l.onSeatBooked(event))
    );
    for (const r of results) {
      if (r.status === "rejected") {
        console.log("listener failed:", (r.reason as Error).message);
      }
    }
  }
}

class EmailListener implements SeatBookedListener {
  async onSeatBooked(event: SeatBooked): Promise<void> {
    console.log("email sent for seat", event.seatId);
  }
}

class DashboardListener implements SeatBookedListener {
  async onSeatBooked(event: SeatBooked): Promise<void> {
    throw new Error(`dashboard down for seat ${event.seatId}`);
  }
}

class AuditListener implements SeatBookedListener {
  async onSeatBooked(event: SeatBooked): Promise<void> {
    console.log("audit logged for seat", event.seatId);
  }
}

class BookingService {
  constructor(private publisher: SeatBookedPublisher) {}

  async confirm(seatId: string): Promise<void> {
    console.log("seat", seatId, "is now BOOKED");
    await this.publisher.publish(new SeatBooked(seatId));
  }
}

async function main() {
  const hub = new SeatBookedHub();
  const email = new EmailListener();
  hub.subscribe(email);
  hub.subscribe(new DashboardListener());
  hub.subscribe(new AuditListener());

  const booking = new BookingService(hub);
  await booking.confirm("A1");

  hub.unsubscribe(email);
  await booking.confirm("A2");
}

main();

export {};
