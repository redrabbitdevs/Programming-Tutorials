import { readFileSync, writeFileSync } from "node:fs";

type Counts = Record<string, number>;

function countByFile(output: string): Counts {
  const counts: Counts = {};
  for (const line of output.split("\n")) {
    const file = /^(.+?)\(\d+,\d+\): error TS\d+/.exec(line)?.[1];
    if (file) counts[file] = (counts[file] ?? 0) + 1;
  }
  return counts;
}

const current = countByFile(readFileSync(0, "utf8"));
if (process.argv.includes("--write")) {
  const sorted = Object.fromEntries(Object.entries(current).sort());
  writeFileSync("strict-budget.json", JSON.stringify(sorted, null, 2) + "\n");
  const total = Object.values(current).reduce((sum, n) => sum + n, 0);
  console.log(`wrote strict-budget.json: ${total} errors`);
  process.exit(0);
}
const budget: Counts = JSON.parse(readFileSync("strict-budget.json", "utf8"));

let over = 0;
for (const file of new Set([...Object.keys(current), ...Object.keys(budget)])) {
  const count = current[file] ?? 0;
  const allowed = budget[file] ?? 0;
  if (count > allowed) {
    console.log(`${file}: budget ${allowed}, now ${count}`);
    over++;
  } else if (count < allowed) {
    console.log(`${file}: budget ${allowed}, now ${count}: lower the budget`);
  }
}
console.log(over === 0 ? "within budget" : `${over} file(s) over budget`);
if (over > 0) process.exitCode = 1;
