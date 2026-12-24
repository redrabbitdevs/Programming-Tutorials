import { close, open, request } from "./lsp-client.ts";

const [file = "src/price.ts", line = "1", column = "1"] = process.argv.slice(2);
const uri = await open(file);

const hover = await request("textDocument/hover", {
  textDocument: { uri },
  position: { line: Number(line) - 1, character: Number(column) - 1 },
});
const { contents } = hover as { contents: { value: string } };
console.log(contents.value);
await close();
