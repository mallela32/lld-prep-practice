class Seat {
  readonly id: number;
  private _status: "AVAILABLE" | "HELD" | "BOOKED" = "AVAILABLE";
  constructor(id: number) {
    this.id = id;
  }
  get status() {
    return this._status;
  }
  get isAvailable() {
    if (this._status === "AVAILABLE") {
      return true;
    }
    return false;
  }
  hold() {
    if (this.status !== "AVAILABLE") {
      throw new Error("Seat is not Available");
    }
    this._status = "HELD";
  }
  book() {
    if (this.status !== "HELD") {
      throw new Error("Seat is not Held so cannot book it");
    }
    this._status = "BOOKED";
  }
  release() {
    if (this.status !== "HELD") {
      throw new Error("Cannot release a non held seat");
    }
    this._status = "AVAILABLE";
  }
}

try {
  new Seat(2).book();
} catch (e) {
  console.log("OK, threw:", (e as Error).message);
}
