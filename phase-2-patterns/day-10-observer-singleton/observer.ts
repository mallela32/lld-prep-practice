// Day 10, part 1: Observer pattern

interface SeatBookedListener {
  onSeatBooked: () => Promise<void>;
}
interface SeatBookedPublisher {
  subscribe: (fn: Function) => void;
  unsubscribe: (fn: Function) => void;
  publish: (event: EventType) => Promise<void>;
}
export {};
