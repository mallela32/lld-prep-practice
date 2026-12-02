# Day 2: Abstraction and interfaces (Wed 2 Dec 2026)

## Definitions
- **Getter** (`get x()`): lets outside code read a value like a field, with no brackets.
- **Setter** (`set x(v)`): runs code when a value is assigned; can validate it.
- **`readonly`**: a field assigned once, in the constructor, never again (compile-time only).
- **Computed getter**: a getter that works out its value each time it is read.
- **Coupling**: how strongly one piece of code depends on another.
- **Abstraction**: expose only what something does and hide how; callers depend on a contract.
- **Interface**: a named list of method signatures a class promises to provide; no code; erased at runtime.
- **`implements`**: a class promising to provide everything in an interface.
- **Dependency injection**: giving an object its dependencies from outside (argument) instead of it choosing them.

## Encapsulation vs abstraction
| | Encapsulation | Abstraction |
|---|---|---|
| Answers | Who may change this data? | What does the caller need to know? |
| Hides | the data (state) | the implementation |
| Tool | private, guarded methods | interfaces, abstract classes |

## Why no `set status` on Seat
A setter takes any value, so it would let code skip the transitions. A named method (hold/book/release) states the operation and checks it is legal.

## My answers

## Got wrong / weak

## Next
