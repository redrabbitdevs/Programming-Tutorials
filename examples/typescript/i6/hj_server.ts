import { createServer } from "node:http";
import type { IncomingMessage, ServerResponse } from "node:http";

function send(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

function handle(req: IncomingMessage, res: ServerResponse): void {
  if (req.method === "GET" && req.url === "/users/1") {
    return send(res, 200, { id: 1, name: "Ada" });
  }
  send(res, 404, { error: "not found" });
}

export async function startServer() {
  const server = createServer(handle);
  await new Promise<void>((ok) => server.listen(0, "127.0.0.1", ok));
  const address = server.address();
  if (address === null || typeof address === "string") {
    throw new Error("no port");
  }
  return { server, url: `http://127.0.0.1:${address.port}` };
}
