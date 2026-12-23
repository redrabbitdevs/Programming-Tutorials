import { setTimeout as sleep } from "node:timers/promises";

async function within<T>(work: Promise<T>, ms: number): Promise<T | "late"> {
  const stop = new AbortController();
  const timer = sleep(ms, "late" as const, { signal: stop.signal });
  try {
    return await Promise.race([work, timer]);
  } finally {
    stop.abort();
  }
}

console.log(await within(sleep(5, 42), 200));
console.log(await within(sleep(200, 42), 5));
