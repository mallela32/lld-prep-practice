// Day 6, part 2: Open/Closed Principle
// New channel = new class + one item in the list. No existing class is edited.

interface Notifier {
  send(userId: string, message: string): Promise<void>;
}

class SmsNotifier implements Notifier {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[sms] to ${userId}: ${message}`);
  }
}

class EmailNotifier implements Notifier {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[email] to ${userId}: ${message}`);
  }
}

// Added later without touching any class above.
class WhatsAppNotifier implements Notifier {
  async send(userId: string, message: string): Promise<void> {
    console.log(`[whatsapp] to ${userId}: ${message}`);
  }
}

// Used only to show that one failing channel does not stop the others.
class BrokenNotifier implements Notifier {
  async send(): Promise<void> {
    throw new Error("provider down");
  }
}

class MultiNotifier implements Notifier {
  constructor(private notifiers: Notifier[]) {}

  async send(userId: string, message: string): Promise<void> {
    const results = await Promise.allSettled(
      this.notifiers.map((notifier) => notifier.send(userId, message)),
    );
    // allSettled never throws, so look at failures ourselves.
    for (const result of results) {
      if (result.status === "rejected") {
        console.warn("A notifier failed:", (result.reason as Error).message);
      }
    }
  }
}

async function main() {
  const notifier = new MultiNotifier([
    new EmailNotifier(),
    new SmsNotifier(),
    new BrokenNotifier(),
    new WhatsAppNotifier(), // the only line added for the new channel
  ]);
  await notifier.send("u1", "Seat A1 is booked");
}

main();

export {};
