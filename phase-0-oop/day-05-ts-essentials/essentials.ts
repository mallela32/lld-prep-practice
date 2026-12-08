// Day 5: TypeScript essentials for LLD (skim). Run: npx tsx phase-0-oop/day-05-ts-essentials/essentials.ts

// 1. Union of literals: the value must be one of these exact strings.
type SeatStatus = "AVAILABLE" | "HELD" | "BOOKED";

// 2. Enum: a named set of constants (a real object at runtime).
enum VehicleType {
  Bike = "BIKE",
  Car = "CAR",
  Truck = "TRUCK",
}

// 3. Generics: a class that works for any type T, checked by the compiler.
class Cache<K, V> {
  private items = new Map<K, V>();
  set(key: K, value: V): void {
    this.items.set(key, value);
  }
  get(key: K): V | undefined {
    return this.items.get(key);
  }
}

// 4. static: belongs to the class itself, not to any object.
class Ticket {
  private static nextId = 1;
  readonly id: number;
  constructor(readonly vehicle: VehicleType) {
    this.id = Ticket.nextId++;
  }
}

const status: SeatStatus = "HELD";
const seatCache = new Cache<string, SeatStatus>();
seatCache.set("A1", status);
console.log("cache A1:", seatCache.get("A1"));
console.log("cache B2:", seatCache.get("B2"));

const t1 = new Ticket(VehicleType.Car);
const t2 = new Ticket(VehicleType.Bike);
console.log("ticket ids:", t1.id, t2.id, "vehicles:", t1.vehicle, t2.vehicle);
