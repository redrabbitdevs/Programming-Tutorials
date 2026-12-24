import { readFileSync, writeFileSync } from "node:fs";

const note = process.argv[2] ?? "strict rollout";
const rows = new Map<string, Set<number>>();
for (const line of readFileSync(0, "utf8").split("\n")) {
  const match = /^(.+?)\((\d+),\d+\): error TS\d+/.exec(line);
  if (!match?.[1] || !match[2]) continue;
  const set = rows.get(match[1]) ?? new Set<number>();
  rows.set(match[1], set.add(Number(match[2])));
}

for (const [file, lines] of rows) {
  const source = readFileSync(file, "utf8").split("\n");
  for (const row of [...lines].sort((a, b) => b - a)) {
    const indent = /^\s*/.exec(source[row - 1] ?? "")?.[0] ?? "";
    source.splice(row - 1, 0, `${indent}// @ts-expect-error ${note}`);
  }
  writeFileSync(file, source.join("\n"));
  console.log(`${file}: ${lines.size} line(s)`);
}
