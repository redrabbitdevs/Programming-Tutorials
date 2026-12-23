import assert from "node:assert/strict";
import { test } from "node:test";
import { createClient } from "../src/client.ts";
import { isUser, isUsers } from "../src/user.ts";
import { startApi } from "../support/api.ts";

async function setup() {
  const api = await startApi();
  const waits: number[] = [];
  const client = createClient({
    baseUrl: api.url,
    wait: async (ms) => waits.push(ms),
  });
  return { api, client, waits };
}

test("returns typed data", async (t) => {
  const { api, client } = await setup();
  t.after(api.stop);
  const result = await client.get("/users", isUsers);
  assert.equal(result.ok && result.value.length, 2);
});

test("retries a 503 with growing waits", async (t) => {
  const { api, client, waits } = await setup();
  t.after(api.stop);
  api.state.failures = 2;
  const result = await client.get("/users/1", isUser);
  assert.equal(result.ok, true);
  assert.deepEqual(waits, [100, 200]);
});

test("does not retry a 404", async (t) => {
  const { api, client } = await setup();
  t.after(api.stop);
  const result = await client.get("/users/9", isUser);
  assert.deepEqual(result, {
    ok: false,
    error: { kind: "http", status: 404 },
  });
  assert.equal(api.state.requests, 1);
});

test("does not retry an HTML reply", async (t) => {
  let requests = 0;
  t.mock.method(globalThis, "fetch", async () => {
    requests++;
    return new Response("<h1>Welcome</h1>");
  });
  const client = createClient({ baseUrl: "http://localhost" });
  const result = await client.get("/users/1", isUser);
  assert.deepEqual(result, { ok: false, error: { kind: "shape" } });
  assert.equal(requests, 1);
});
