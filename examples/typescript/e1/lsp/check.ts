import { close, open, request } from "./lsp-client.ts";

type Diagnostic = {
  range: { start: { line: number } };
  code: number;
  message: string;
};

const file = process.argv[2] ?? "scripts/seed.ts";
const uri = await open(file);

const report = await request("textDocument/diagnostic", {
  textDocument: { uri },
});
const { items } = report as { items: Diagnostic[] };
for (const d of items) {
  console.log(`${file}:${d.range.start.line + 1} TS${d.code} ${d.message}`);
}
console.log(`${items.length} problem(s)`);
await close();
