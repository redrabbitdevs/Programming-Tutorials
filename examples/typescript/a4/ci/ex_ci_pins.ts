import { readFile } from "node:fs/promises";

type Manifest = { devDependencies?: Record<string, string> };

const args = process.argv.slice(2);
const file = args.find((arg) => !arg.startsWith("--")) ?? "ci-package.json";
const manifest: Manifest = JSON.parse(await readFile(file, "utf8"));
const exact = /^\d+\.\d+\.\d+$/;

let ranges = 0;
for (const [name, spec] of Object.entries(manifest.devDependencies ?? {})) {
  const pinned = exact.test(spec);
  if (!pinned) ranges += 1;
  console.log(`${pinned ? "pinned" : "range "} ${name} ${spec}`);
}
if (args.includes("--fail") && ranges > 0) process.exitCode = 1;
