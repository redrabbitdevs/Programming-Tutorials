import type { AddressInfo } from "node:net";
import { parseLink, type Link } from "../lnk/shared/api.ts";
import { createApp } from "../lnk/server/http.ts";
import { createStore } from "../lnk/server/store.ts";

type Result = { ok: true; link: Link } | { ok: false; error: string };

async function createLink(base: string, url: string): Promise<Result> {
  const response = await fetch(`${base}/api/links`, {
    method: "POST",
    body: JSON.stringify({ url }),
  });
  const data: unknown = await response.json();
  const link = response.ok ? parseLink(data) : null;
  if (link) return { ok: true, link };
  const error = (data as { error?: unknown }).error;
  return { ok: false, error: typeof error === "string" ? error : "bad reply" };
}

const server = createApp(createStore(), { write: () => {} });
await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
console.log(await createLink(base, "https://example.com/"));
console.log(await createLink(base, "ftp://example.com/"));
server.close();
