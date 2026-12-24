import { writeFileSync } from "node:fs";

const count = Number(process.argv[2] ?? "1000");
const lines = ['import { save } from "./row.ts";', ""];

for (let i = 0; i < count; i++) {
  const code = String(i % 1000).padStart(3, "0");
  lines.push(`save({ code: { value: "${code}" } });`);
}

writeFileSync("calls.ts", lines.join("\n") + "\n");
console.log(`wrote ${count} calls to calls.ts`);
