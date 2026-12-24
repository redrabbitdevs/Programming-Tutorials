import { writeFileSync } from "node:fs";

const lines = ['import { add } from "./label-row.ts";', ""];

for (let i = 0; i < 1000; i++) {
  const code = String(i).padStart(3, "0");
  lines.push(`add({ code: "${code}", label: "#${code}" });`);
}

writeFileSync("entries.ts", lines.join("\n") + "\n");
console.log("wrote 1000 calls to entries.ts");
