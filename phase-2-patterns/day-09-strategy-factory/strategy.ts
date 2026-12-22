// Day 9, part 1: Strategy pattern
export interface PricingContext {
  base: number;
  showDate: Date;
  now: Date;
}
export interface PricingStrategy {
  price: (ctx: PricingContext) => number;
}

export class RegularPrice implements PricingStrategy {
  constructor() {}
  price(ctx: PricingContext) {
    return ctx.base;
  }
}

export class WeekendPrice implements PricingStrategy {
  constructor() {}
  price(ctx: PricingContext) {
    return ctx.base * 1.2;
  }
}
export class Earlybird implements PricingStrategy {
  constructor() {}
  price(ctx: PricingContext) {
    const DAY_MS = 24 * 60 * 60 * 1000;
    if (ctx.showDate.getTime() - ctx.now.getTime() >= 7 * DAY_MS) {
      return ctx.base * 0.8;
    } else {
      return ctx.base;
    }
  }
}
export class PriceCalculator {
  constructor(private strategy: PricingStrategy) {}
  total(pricingContext: PricingContext) {
    return this.strategy.price(pricingContext);
  }
}
// The "is this person a student?" check is NOT here: this class only prices.
// Whoever picks the strategy verifies the student first.
export class StudentPricing implements PricingStrategy {
  price(ctx: PricingContext) {
    return ctx.base * 0.9;
  }
}

const now = new Date("2026-12-16T10:00:00Z");
const farShow = new Date("2026-12-30T18:00:00Z"); // 14 days away
const nearShow = new Date("2026-12-18T18:00:00Z"); // 2 days away

function show(label: string, strategy: PricingStrategy, showDate: Date): void {
  const total = new PriceCalculator(strategy).total({
    base: 500,
    showDate,
    now,
  });
  console.log(label, total);
}

show("regular        ", new RegularPrice(), farShow); // 500
show("weekend        ", new WeekendPrice(), farShow); // 600
show("earlybird far  ", new Earlybird(), farShow); // 400
show("earlybird near ", new Earlybird(), nearShow); // 500, not an error
show("student        ", new StudentPricing(), farShow); // 450

export {};
