import { text } from "node:stream/consumers";

const pattern = /^(.+)\(\d+,\d+\): error (TS\d+):/;

function countBy(output: string, group: 1 | 2): Map<string, number> {
  const counts = new Map<string, number>();
  for (const entry of output.split("\n")) {
    const key = pattern.exec(entry)?.[group];
    if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

const output = await text(process.stdin);
console.log("| file | errors |\n|---|---|");
for (const [file, count] of countBy(output, 1)) {
  console.log(`| ${file} | ${count} |`);
}
console.log(`\ncodes: ${[...countBy(output, 2).keys()].sort().join(", ")}`);
