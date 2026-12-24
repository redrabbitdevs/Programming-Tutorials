import { tally, type Counts } from "./lib/tally.js";

function report(counts: Counts): string[] {
  const lines: string[] = [];
  for (const [word, count] of counts) lines.push(`${word} ${count}`);
  return lines;
}

const words = process.argv.slice(2);
console.log(report(tally(words)).join("\n"));
