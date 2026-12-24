import { text } from "node:stream/consumers";

const pattern = /^(.+)\((\d+),(\d+)\): error (TS\d+): (.*)$/;

function annotate(output: string): string[] {
  const result: string[] = [];
  for (const entry of output.split("\n")) {
    const match = pattern.exec(entry);
    if (!match) continue;
    const [, file, line, col, code, message] = match;
    const where = `file=${file},line=${line},col=${col}`;
    result.push(`::error ${where}::${code} ${message}`);
  }
  return result;
}

console.log(annotate(await text(process.stdin)).join("\n"));
