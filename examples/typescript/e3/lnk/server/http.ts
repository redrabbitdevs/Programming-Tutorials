import { readFile } from "node:fs/promises";
import { createServer, type IncomingMessage, type Server } from "node:http";
import type { ServerResponse } from "node:http";
import { join } from "node:path";
import { parseCreateLink, type ApiError, type Link } from "../shared/api.ts";
import { toShortCode } from "../shared/links.ts";
import type { Store } from "./store.ts";

const js = "text/javascript; charset=utf-8";
const files: Record<string, [path: string, type: string]> = {
  "/": ["public/index.html", "text/html; charset=utf-8"],
  "/client/client.js": ["dist/client/client.js", js],
  "/shared/api.js": ["dist/shared/api.js", js],
  "/shared/links.js": ["dist/shared/links.js", js],
};

class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function sendJson(
  response: ServerResponse,
  status: number,
  body: Link | ApiError,
): void {
  response.writeHead(status, { "Content-Type": "application/json" });
  response.end(JSON.stringify(body));
}

async function readJson(request: IncomingMessage, limit = 10_000) {
  const chunks: Buffer[] = [];
  let bytes = 0;
  for await (const chunk of request) {
    if (!Buffer.isBuffer(chunk)) throw new TypeError("expected Buffer chunks");
    bytes += chunk.byteLength;
    if (bytes > limit) throw new HttpError(413, "body too large");
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;
  } catch {
    throw new HttpError(400, "invalid JSON");
  }
}

type Reply = [status: number, body: Link];

async function api(
  store: Store,
  request: IncomingMessage,
  path: string,
): Promise<Reply> {
  if (request.method === "POST" && path === "/api/links") {
    const parsed = parseCreateLink(await readJson(request));
    if (!parsed.ok) throw new HttpError(400, parsed.error);
    return [201, store.add(parsed.value.url)];
  }
  const match = /^\/api\/links\/(\w+)$/.exec(path);
  const id = match?.[1];
  const code = id === undefined ? null : toShortCode(id);
  const link = request.method === "GET" && code ? store.get(code) : null;
  if (link) return [200, link];
  throw new HttpError(404, "not found");
}

async function route(
  store: Store,
  request: IncomingMessage,
  response: ServerResponse,
  root: string,
): Promise<void> {
  const path = new URL(request.url ?? "/", "http://localhost").pathname;
  const file = request.method === "GET" ? files[path] : undefined;
  if (file) {
    response.writeHead(200, { "Content-Type": file[1] });
    response.end(await readFile(join(root, file[0])));
    return;
  }
  if (path.startsWith("/api/")) {
    const [status, body] = await api(store, request, path);
    return sendJson(response, status, body);
  }
  const code = toShortCode(path.slice(1));
  const target = request.method === "GET" && code ? store.visit(code) : null;
  if (!target) throw new HttpError(404, "not found");
  response.writeHead(302, { Location: target }).end();
}

type Options = { root?: string; write?: (line: string) => void };

export function createApp(store: Store, options: Options = {}): Server {
  const { root = process.cwd(), write = console.log } = options;
  return createServer(async (request, response) => {
    try {
      await route(store, request, response, root);
    } catch (error) {
      const known = error instanceof HttpError;
      if (!known) write(String(error));
      const status = known ? error.status : 500;
      const message = known ? error.message : "internal error";
      write(`${request.method} ${request.url} -> ${status} ${message}`);
      sendJson(response, status, { error: message });
    }
  });
}
