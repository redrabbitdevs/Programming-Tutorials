import { setTimeout as sleep } from "node:timers/promises";

async function mapAsync<T, U>(
  items: readonly T[],
  limit: number,
  fn: (item: T) => Promise<U>,
): Promise<U[]> {
  const results: U[] = [];
  const queue = items.entries();
  async function worker(): Promise<void> {
    for (const [i, item] of queue) results[i] = await fn(item);
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

let running = 0;
let peak = 0;
const doubled = await mapAsync([30, 10, 20, 5], 2, async (ms) => {
  peak = Math.max(peak, ++running);
  await sleep(ms);
  running--;
  return ms * 2;
});

console.log(doubled, peak);
