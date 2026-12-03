# Day 3: Abstract classes vs interfaces (Thu 3 Dec 2026)

## Definitions
- **Tight coupling**: code depends on a specific concrete class; changing that class forces changes in the code that uses it.
- **Loose coupling**: code depends only on an interface, so any class matching it can be swapped in with no change to the caller.
- **Concrete class**: a real class with code (MockGateway), as opposed to an interface or abstract idea.
- **Abstract class**: a class you cannot create objects from directly (`new BaseGateway()` is an error). It can hold real code and abstract methods.
- **Abstract method**: a signature with no body, declared `abstract`; every subclass must implement it.
- **`extends`**: a class inheriting from another class. **Subclass** = the one that extends; **parent class** = the one extended.
- **`protected`**: visible inside the class and its subclasses, not to outside code.
- **Supertype / subtype**: PaymentGateway is the supertype, BaseGateway a subtype. A subtype can be used where the supertype is expected, not the reverse.
- **Substitution**: passing a more specific thing where a more general one is expected; works because the subtype keeps every promise of the supertype.
- **Script file vs module file (TS)**: no import/export = script, names go into one global scope shared by all files; with import/export (even `export {};`) = module, names stay private to the file.
- **Declaration merging**: two interfaces with the same name in the same scope are merged into one.

## Interface vs abstract class
| | Interface | Abstract class |
|---|---|---|
| Holds code | No, signatures only | Yes, shared code plus abstract methods |
| A class can use | many (`implements A, B`) | only one (`extends`) |
| Exists at runtime | No, erased | Yes, it is a real class |
| Use it when | you only need a contract | related classes share real code |

Rule of thumb: start with an interface; add an abstract class only when several implementations share real code. Functions should depend on the smallest contract they need (the interface), not on the helper base class.

## My answers
- Why checkout takes PaymentGateway and not BaseGateway: it should depend on the contract; BaseGateway is only an implementation helper, and requiring it would force every gateway to inherit.

## Got wrong / weak
- Mixed up the tight-coupling answer with the question (answered what goes wrong without the interface).
- Added doCharge to the public interface; typed checkout as BaseGateway; put the mock's tok_fail rule in the shared charge().
- Two files with no export clashed in the global scope (fix: `export {};`).
- Skipped: why `new BaseGateway()` is not allowed; the final run with the empty token and StripeGateway.

## Next
Fri 4 Dec: inheritance, polymorphism, composition vs inheritance (AppError in the seat-booking project).
