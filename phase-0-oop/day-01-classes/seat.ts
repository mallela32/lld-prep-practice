class Seat {
  private id: number;
  private status: "AVAILABLE" | "HELD" | "BOOKED" = "AVAILABLE";
  constructor(id: number) {
    this.id = id;
  }
  getSeatStatus() {
    return this.status;
  }
  hold() {
    if (this.status !== "AVAILABLE") {
      throw new Error("Seat is not Available");
    }
    this.status = "HELD";
  }
  book() {
    if (this.status !== "HELD") {
      throw new Error("Seat is not Held so cannot book it");
    }
    this.status = "BOOKED";
  }
  release() {
    if (this.status !== "HELD") {
      throw new Error("Cannot release a non held seat");
    }
    this.status = "AVAILABLE";
  }
}

try {
  new Seat(2).book();
} catch (e) {
  console.log("OK, threw:", (e as Error).message);
}
