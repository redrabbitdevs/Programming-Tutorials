import { createServer } from "node:http";
import { text } from "node:stream/consumers";
import type { User } from "../src/user.ts";

export async function startApi() {
  const users: User[] = [{ id: 1, name: "Ada" }, { id: 2, name: "Alan" }];
  const state = { requests: 0, failures: 0 };

  const server = createServer(async (req, res) => {
    state.requests++;
    const reply = (status: number, data: unknown) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(data));
    };
    if (state.failures > 0) {
      state.failures--;
      return reply(503, { error: "busy" });
    }
    if (req.method === "POST" && req.url === "/users") {
      const body: unknown = JSON.parse(await text(req));
      const { name } = body as { name: string };
      const user = { id: users.length + 1, name };
      users.push(user);
      return reply(201, user);
    }
    if (req.url === "/users") return reply(200, users);
    const user = users.find((u) => req.url === `/users/${u.id}`);
    return user ? reply(200, user) : reply(404, { error: "missing" });
  });

  await new Promise<void>((ok) => server.listen(0, "127.0.0.1", ok));
  const address = server.address();
  const port = typeof address === "object" ? address?.port : 0;
  const stop = () => {
    server.closeAllConnections();
    server.close();
  };
  return { url: `http://127.0.0.1:${port}`, state, stop };
}
