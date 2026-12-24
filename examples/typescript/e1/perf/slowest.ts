import { readFileSync } from "node:fs";
import { basename } from "node:path";

type TraceEvent = {
  name: string;
  ph: string;
  ts: number;
  args?: { checkerId?: number; path?: string };
};

const file = process.argv[2] ?? "trace/trace.json";
const events = JSON.parse(readFileSync(file, "utf8")) as TraceEvent[];
const started = new Map<number, number>();
const spent = new Map<string, number>();

for (const event of events) {
  const { checkerId, path } = event.args ?? {};
  if (event.name !== "checkSourceFile") continue;
  if (checkerId === undefined || path === undefined) continue;
  if (event.ph === "B") started.set(checkerId, event.ts);
  if (event.ph === "E") {
    const time = event.ts - (started.get(checkerId) ?? event.ts);
    spent.set(path, (spent.get(path) ?? 0) + time);
  }
}

const top = [...spent].sort((a, b) => b[1] - a[1]).slice(0, 3);
for (const [path, micros] of top) {
  const ms = (micros / 1000).toFixed(1).padStart(7);
  console.log(`${ms} ms  ${basename(path)}`);
}
