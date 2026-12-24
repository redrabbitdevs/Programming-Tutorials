import { readFileSync } from "node:fs";

type TraceEvent = {
  name: string;
  ph: string;
  ts: number;
  args?: { checkerId?: number };
};

const file = process.argv[2] ?? "trace/trace.json";
const events = JSON.parse(readFileSync(file, "utf8")) as TraceEvent[];
const busy = new Map<number, number>();
const open = new Map<number, number>();

for (const event of events) {
  const id = event.args?.checkerId;
  if (event.name !== "checkSourceFile" || id === undefined) continue;
  if (event.ph === "B") open.set(id, event.ts);
  if (event.ph === "E") {
    const time = event.ts - (open.get(id) ?? event.ts);
    busy.set(id, (busy.get(id) ?? 0) + time);
  }
}

for (const [id, micros] of [...busy].sort((a, b) => a[0] - b[0])) {
  console.log(`checker ${id}: ${(micros / 1000).toFixed(1)} ms`);
}
