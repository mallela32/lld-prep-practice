// Day 4: inheritance. Based on src/shared/errors.ts in the seat-booking project.
// Write your code in this file.
//
// TODO 1: class AppError extends Error
//         constructor(statusCode: number, code: string, message: string)
//         keep statusCode and code as readonly public fields; pass message up to Error
// TODO 2: ValidationError extends AppError   -> 400, "VALIDATION_ERROR"
// TODO 3: NotFoundError extends AppError     -> 404, "NOT_FOUND"
// TODO 4: SeatUnavailableError extends AppError, constructor(seatId: string)
//         -> 409, "SEAT_UNAVAILABLE", message "Seat <seatId> is not available"
// TODO 5: create one object of each subclass, and print for each:
//         e.statusCode, e.code, e.message, e instanceof AppError, e instanceof Error
//
// Run: npx tsx phase-0-oop/day-04-inheritance/errors.ts
class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;
  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

class SeatUnavailableError extends AppError {
  constructor(seatId: number) {
    super(409, "SEAT_UNAVAILABLE", `seat ${seatId} is not available`);
  }
}

class NotFoundError extends AppError {
  constructor(seatId: number) {
    super(404, "NOT_FOUND", `seat ${seatId} is not found`);
  }
}

class ValidationError extends AppError {
  constructor(message: string) {
    super(400, "VALIDATION_ERROR", message);
  }
}

const errors = [
  new SeatUnavailableError(42),
  new NotFoundError(42),
  new ValidationError("Request body is required"),
];

for (const e of errors) {
  console.log(
    e.constructor.name,
    e.statusCode,
    e.code,
    e.message,
    "| instanceof AppError:",
    e instanceof AppError,
    "| instanceof Error:",
    e instanceof Error,
  );
}

export {};
