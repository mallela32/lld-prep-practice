// Day 10, part 2: Singleton pattern

// 1. The problem: a new limiter per request, so every request is allowed.
class RateLimiter {
  private count = 0;
  constructor(private limit: number) {}

  allow(): boolean {
    if (this.count >= this.limit) return false;
    this.count++;
    return true;
  }
}

function handleRequestBroken(): string {
  const limiter = new RateLimiter(2);
  return limiter.allow() ? "allowed" : "blocked";
}

// 2. Singleton: the class keeps the one instance and hands it out.
class SingletonRateLimiter {
  private static instance: SingletonRateLimiter | undefined;
  private count = 0;
  private constructor(private limit: number) {}

  static getInstance(): SingletonRateLimiter {
    if (!SingletonRateLimiter.instance) {
      SingletonRateLimiter.instance = new SingletonRateLimiter(2);
    }
    return SingletonRateLimiter.instance;
  }

  allow(): boolean {
    if (this.count >= this.limit) return false;
    this.count++;
    return true;
  }
}

function handleRequestSingleton(): string {
  return SingletonRateLimiter.getInstance().allow() ? "allowed" : "blocked";
}

// 3. Pass it in: create once in main and hand it to whoever needs it.
function handleRequest(limiter: RateLimiter): string {
  return limiter.allow() ? "allowed" : "blocked";
}

function main() {
  console.log("1. new limiter per request");
  for (let i = 1; i <= 5; i++) console.log("  request", i, handleRequestBroken());

  console.log("2. singleton");
  for (let i = 1; i <= 5; i++) console.log("  request", i, handleRequestSingleton());

  console.log("3. test A then test B, singleton (shared count)");
  console.log("  test B first request:", handleRequestSingleton());

  console.log("4. test A then test B, passed in (fresh limiter each)");
  const a = new RateLimiter(2);
  handleRequest(a);
  handleRequest(a);
  const b = new RateLimiter(2);
  console.log("  test B first request:", handleRequest(b));
}

main();

export {};
