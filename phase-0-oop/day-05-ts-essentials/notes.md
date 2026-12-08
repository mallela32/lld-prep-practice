# Day 5: TypeScript essentials for LLD (Sat 5 Dec 2026)

## Definitions
- **Union (`A | B`)**: a value that is one of the listed types. A **literal union** (`"AVAILABLE" | "HELD" | "BOOKED"`) allows only those exact values and is erased at runtime.
- **Enum**: a named set of constants that exists at runtime as a real object (`VehicleType.Car`). Use it when you need named constants to reference or loop over.
- **Generic / type parameter (`<K, V>`)**: a class or function written with type placeholders, filled in at each use (`Cache<string, SeatStatus>`); the compiler checks every use. Used for the LRU Cache problem.
- **`static`**: a member that belongs to the class itself and is shared by all objects; accessed as `ClassName.member`, not through `this`. Public statics are inherited by child classes. Used for counters and Singleton.
- **Optional return `V | undefined`**: forces callers to handle "not found".

## My answers
- Enum for vehicle types because it exists at runtime; generics so one class works for any types; static so the member belongs to the class.

## Got wrong / weak
- Said static members are not inherited (child classes do inherit public statics); did not say where the shared counter lives (on the class).
- Wording: "generics as the class inputs" (they are type parameters).

## Next
SOLID, one principle per day, when you say start. Mock rounds come after SOLID, patterns and two LLD problems. Seat tests are last in the path.
