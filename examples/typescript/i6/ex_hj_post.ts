import { createServer } from "node:http";
import { text } from "node:stream/consumers";

const server = createServer(async (req, res) => {
  const data: unknown = JSON.parse(await text(req));
  const ok = typeof data === "object" && data !== null && "name" in data;
  res.writeHead(ok ? 201 : 400).end();
});
await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
const address = server.address();
const port = typeof address === "object" ? address?.port : 0;

for (const body of [{ name: "Ada" }, {}]) {
  const response = await fetch(`http://127.0.0.1:${port}`, {
    method: "POST",
    body: JSON.stringify(body),
  });
  console.log(response.status);
}
server.close();
export {};
