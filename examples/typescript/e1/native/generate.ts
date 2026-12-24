import { mkdirSync, writeFileSync } from "node:fs";

const count = Number(process.argv[2] ?? "2000");
mkdirSync("big/src", { recursive: true });

function source(i: number): string {
  return `
export type Item${i} = { id: number; name: string; tags: string[] };

export function make${i}(id: number): Item${i} {
  return { id, name: "item-${i}", tags: [] };
}

export const even${i} = Array.from({ length: 10 }, (_, k) => make${i}(k))
  .filter((item) => item.id % 2 === 0)
  .map((item) => ({ ...item, tags: [item.name] }));
`;
}

for (let i = 0; i < count; i++) {
  writeFileSync(`big/src/m${i}.ts`, source(i));
}
console.log(`wrote ${count} files to big/src`);
