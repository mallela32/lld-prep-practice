# Anchors: one line to remember each concept

Re-read this for 5 minutes before an interview. Add your own better anchors.

| Concept | One-line definition | Anchor (Naruto / One Piece) |
|---|---|---|
| Class vs object | A class is the template; an object (instance) is a real thing made from it, with its own data. | The Uchiha clan is the class; Sasuke and Itachi are objects. |
| `this` | Inside a method, `this` refers to the object the method was called on. | "My own chakra": when Sasuke uses a jutsu, it spends Sasuke's chakra, not Itachi's. |
| Encapsulation | Hide the data (private) and change it only through methods that check the rules. | A sealed scroll: only approved methods open it, and a wrong step throws an error. |
| Abstraction | Show what something does, hide how; callers depend on a contract. | A mission scroll says "rescue the target"; the ninja chooses how. |
| Interface | A named list of method signatures; no code; erased at runtime. | A mission rating: "A-rank needs fight() and heal()". Any ninja who can do both qualifies. |
| Abstract class | A class you cannot create directly; holds shared code plus abstract methods subclasses must fill in. | Academy training: everyone learns the same chakra control, each picks their own jutsu. |
| Coupling | How strongly one piece of code depends on another. Loose = depends on an interface. | A crew that works with any "navigator" vs a crew that only works with Nami. |
| Supertype / subtype | A subtype can be used where the supertype is expected, never the reverse. | Every Uchiha is a ninja, but not every ninja is an Uchiha. |
| Inheritance | A child class automatically gets the parent's fields and methods, and can add more. Test: child "is a" parent. | Every Uchiha is born with the Sharingan; Itachi adds his own jutsu. |
| Composition | A class owns another object as a field ("has a") instead of inheriting from it. | Kakashi is not an Uchiha, but he has a Sharingan. Luffy is not a Devil Fruit; he has one. |
| Overriding | A child class replaces a method it inherited with its own version (same name). | Itachi's useSharingan() replaces the Uchiha one with Tsukuyomi. |
| `super` | `super(...)` runs the parent's constructor first; `super.method()` runs the parent's version of a method. | Itachi first uses the clan's base Sharingan, then adds his own jutsu. |
| Polymorphism | One method name, called on different objects, does a different thing depending on the real object. | Same order "use your eyes": Sasuke adds Chidori, Itachi casts Tsukuyomi. |
| Dynamic dispatch | The runtime step that picks the real object's version of a method. In JS it works through the prototype chain. | Search Itachi's own scroll, then his rank scroll, then the Uchiha archive; first match wins. |
| Prototype chain | Each object links to a prototype, which links to its parent's; a missing method is searched up the chain. | The chain of scrolls above. |
| Delegation | A holder receives a call and passes the job to the object it holds. | Naruto asks Kurama for chakra instead of making it himself. |
| Is-a vs has-a test | Say it out loud: "X is a Y" (extends) or "X has a Y" (field). Prefer composition when adding or combining behaviour. | Itachi is an Uchiha; Kakashi has a Sharingan. |
