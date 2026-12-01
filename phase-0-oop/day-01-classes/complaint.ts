// Day 1: classes, objects, constructors, this.
// TODO (yours): add a describe() method that prints "101: No water supply (OPEN)",
// then call it on both complaints.

class Complaint {
  id: number;
  text: string;
  status: string;

  constructor(id: number, text: string) {
    this.id = id;
    this.text = text;
    this.status = "OPEN";
  }

  close() {
    this.status = "CLOSED";
  }
  describe() {
    return this.id + " " + this.text + " " + "(" + this.status + ")    ";
  }
}

const c1 = new Complaint(101, "No water supply");
const c2 = new Complaint(102, "Road broken");

c1.close();
console.log(c1.status); // CLOSED
console.log(c2.status); // OPEN
console.log(c1.describe());
c1.status = "banana";
console.log(c1.status); // or console.log(c1.status)
