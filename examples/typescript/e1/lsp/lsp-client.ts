import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

type Message = { id?: number | string; method?: string; result?: unknown };

const server = spawn("npx", ["tsc", "--lsp", "--stdio"]);
const waiting = new Map<number | string, (result: unknown) => void>();
let nextId = 1;
let buffer = Buffer.alloc(0);

function write(message: object): void {
  const body = JSON.stringify({ jsonrpc: "2.0", ...message });
  const header = `Content-Length: ${Buffer.byteLength(body)}\r\n\r\n`;
  server.stdin.write(header + body);
}

export function notify(method: string, params?: object): void {
  write({ method, params });
}

export function request(method: string, params?: object): Promise<unknown> {
  const id = nextId++;
  write({ id, method, params });
  return new Promise((done) => waiting.set(id, done));
}

function handle(message: Message): void {
  if (message.id === undefined) return;
  if (message.method !== undefined) {
    write({ id: message.id, result: null });
  } else {
    waiting.get(message.id)?.(message.result);
    waiting.delete(message.id);
  }
}

server.stdout.on("data", (chunk: Buffer) => {
  buffer = Buffer.concat([buffer, chunk]);
  while (true) {
    const end = buffer.indexOf("\r\n\r\n");
    if (end < 0) return;
    const header = buffer.toString("ascii", 0, end);
    const start = end + 4;
    const stop = start + Number(/Content-Length: (\d+)/.exec(header)?.[1]);
    if (buffer.length < stop) return;
    handle(JSON.parse(buffer.toString("utf8", start, stop)) as Message);
    buffer = buffer.subarray(stop);
  }
});

export async function open(file: string): Promise<string> {
  const uri = pathToFileURL(file).href;
  const text = readFileSync(file, "utf8");
  const rootUri = pathToFileURL(process.cwd()).href;
  await request("initialize", { processId: null, rootUri, capabilities: {} });
  notify("initialized", {});
  notify("textDocument/didOpen", {
    textDocument: { uri, languageId: "typescript", version: 1, text },
  });
  return uri;
}

export async function close(): Promise<void> {
  await request("shutdown");
  notify("exit");
}
