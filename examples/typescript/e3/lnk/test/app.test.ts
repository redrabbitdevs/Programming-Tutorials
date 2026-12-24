import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { join } from "node:path";
import { after, before, describe, it } from "node:test";
import { createApp } from "../server/http.ts";
import { createStore } from "../server/store.ts";
import { parseLink } from "../shared/api.ts";

describe("link shortener", () => {
  const lines: string[] = [];
  const root = join(import.meta.dirname, "..");
  const write = (line: string) => lines.push(line);
  const server = createApp(createStore(), { root, write });
  let base = "";
  before(async () => {
    await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  after(() => server.close());

  const shorten = (body: unknown) =>
    fetch(`${base}/api/links`, { method: "POST", body: JSON.stringify(body) });

  it("shortens a link and redirects to it", async () => {
    const created = await shorten({ url: "https://example.com/a/long/path" });
    assert.equal(created.status, 201);
    const link = parseLink(await created.json());
    assert.ok(link, "the reply is a Link");
    assert.equal(link.code, "g8");

    const visit = await fetch(`${base}/${link.code}`, { redirect: "manual" });
    assert.equal(visit.status, 302);
    assert.equal(visit.headers.get("location"), link.url);
  });

  it("rejects bodies that are not a valid CreateLink", async () => {
    const cases = [{ url: "javascript:alert(1)" }, { link: "x" }, "text"];
    for (const body of cases) {
      assert.equal((await shorten(body)).status, 400);
    }
    assert.match(lines.at(-1) ?? "", /-> 400 url required$/);
  });

  it("answers 413 when the body is over 10,000 bytes", async () => {
    const url = `https://example.com/${"é".repeat(6_000)}`;
    const response = await shorten({ url });
    assert.equal(response.status, 413);
    assert.deepEqual(await response.json(), { error: "body too large" });
  });

  it("serves the page and 404s unknown or malformed codes", async () => {
    const page = await fetch(base);
    assert.match(page.headers.get("content-type") ?? "", /^text\/html/);
    assert.equal((await fetch(`${base}/nope`)).status, 404);
    assert.equal((await fetch(`${base}/no-such_code`)).status, 404);
  });
});
