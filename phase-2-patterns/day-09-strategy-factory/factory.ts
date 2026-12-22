import {
  PriceCalculator,
  Earlybird,
  PricingContext,
  PricingStrategy,
  RegularPrice,
  StudentPricing,
  WeekendPrice,
} from "./strategy";

// Day 9, part 2: Factory pattern

// Every kind that can be asked for. A typo in our own code is a compile error.
type PricingKind = "regular" | "weekend" | "earlybird" | "student" | "festival";

// Added later: this class, one name in the union above, one entry in the registry below.
class FestivalPricing implements PricingStrategy {
  price(ctx: PricingContext): number {
    return ctx.base * 1.5;
  }
}

// Record<PricingKind, ...> makes the compiler demand one entry per kind.
const registry: Record<PricingKind, () => PricingStrategy> = {
  regular: () => new RegularPrice(),
  weekend: () => new WeekendPrice(),
  earlybird: () => new Earlybird(),
  student: () => new StudentPricing(),
  festival: () => new FestivalPricing(),
};

// Returns the INTERFACE, so callers never name a concrete class.
// The runtime check matters: a kind that arrives in an HTTP request is just a string.
function createPricing(kind: PricingKind): PricingStrategy {
  // Object.hasOwn, not `in`: `in` would accept inherited names like "constructor".
  if (!Object.hasOwn(registry, kind)) {
    throw new Error(`Unknown pricing kind: ${kind}`);
  }
  return registry[kind]();
}

const now = new Date("2026-12-16T10:00:00Z");
const showDate = new Date("2026-12-30T18:00:00Z"); // 14 days away

// Both places ask the SAME factory, so they can never disagree.
function showPrice(kind: PricingKind, base: number): number {
  return new PriceCalculator(createPricing(kind)).total({ base, showDate, now });
}
function checkout(kind: PricingKind, base: number): number {
  return new PriceCalculator(createPricing(kind)).total({ base, showDate, now });
}

const kinds: PricingKind[] = ["regular", "weekend", "earlybird", "student", "festival"];
for (const kind of kinds) {
  console.log(kind.padEnd(10), "shown:", showPrice(kind, 500), "charged:", checkout(kind, 500));
}

for (const bad of ["festivl", "constructor"]) {
  try {
    createPricing(bad as PricingKind);
  } catch (e) {
    console.log("caught:", (e as Error).message);
  }
}

export {};
