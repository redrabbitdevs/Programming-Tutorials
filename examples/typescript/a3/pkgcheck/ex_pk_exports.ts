import { readFile } from "node:fs/promises";

type Target = string | Record<string, string>;

function describe(path: string, target: Target): string {
  if (typeof target === "string") return `${path}: no types condition`;
  const first = Object.keys(target)[0];
  return first === "types"
    ? `${path}: ok`
    : `${path}: types is not first (${first} is)`;
}

const file = process.argv[2] ?? "fixture.json";
const pkg = JSON.parse(await readFile(file, "utf8"));
const exports: Record<string, Target> = pkg.exports ?? {};
for (const [path, target] of Object.entries(exports)) {
  console.log(describe(path, target));
}
