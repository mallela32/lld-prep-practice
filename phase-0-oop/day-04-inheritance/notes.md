# Day 4: Inheritance, polymorphism, composition (Fri 4 Dec 2026)

## Definitions
- **Inheritance**: a child class automatically gets the parent's fields and methods (`extends`) and can add more. Use it only for a true "is-a".
- **Parent / child (base / derived, super / sub) class**.
- **`super(...)`**: runs the parent's constructor; must run before `this` in a child constructor. The parent builds its part of the object first.
- **`instanceof`**: runtime check that an object was made from a class or one of its children.
- **Overriding**: a child replaces an inherited method with its own version. `super.method()` calls the parent's version.
- **Polymorphism**: one method name, called on different objects, behaves differently depending on the real object.
- **Dynamic dispatch**: the runtime step that picks the real object's version. In JS the mechanism is the prototype chain (own object, then its prototype, then the parent's prototype); a version found earlier shadows one further up.
- **Composition**: a class holds another object in a field ("has-a") and uses it. **Delegation**: passing the job to that held object.
- **HTTP status codes**: 400 bad request, 404 not found, 409 conflict with current state.

## Inheritance vs composition
| | Inheritance | Composition |
|---|---|---|
| Relationship | is-a | has-a |
| Parents | one | any number of held objects |
| Change at runtime | no | yes (swap the held object) |
| Coupling | tight to parent internals | loose, via an interface |
| Use when | true is-a, stable parent (AppError family) | adding or combining behaviour (RetryingGateway wraps a gateway) |

Class explosion: 3 eye types x 3 natures = 9 classes by inheritance, 6 by composition.

## My answers
- Depend on an interface, not a class; a BaseEye abstract class can hold shared code (blink) while `see` is left to each eye.
- NotFoundError is-a AppError; Booking has-a Seat; Naruto has-a Kurama; Car has-a Engine.

## Got wrong / weak
- RetryingGateway: it has-a gateway (field + delegation) and is-a PaymentGateway (implements the contract). Reason is not "different logic".
- Sasuke and Itachi are siblings (same parent); Sasuke is-a Uchiha. Say it aloud: "Sasuke is an Uchiha" fits, "Sasuke has an Uchiha" does not.
- Not done: the 3 interview answers (why Retrying is not `extends`, AppError as good inheritance, inheritance vs composition in 4 sentences).

## Next
Replay the 3 interview answers, then wait for "let's move to a new topic".
