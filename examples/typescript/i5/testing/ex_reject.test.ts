import assert from "node:assert/strict";
import { test } from "node:test";

async function load(id: number): Promise<string> {
  if (id < 0) throw new RangeError("bad id");
  return `user ${id}`;
}

test("loads a user", async () => {
  assert.equal(await load(1), "user 1");
});

test("rejects a negative id", async () => {
  await assert.rejects(load(-1), RangeError);
});
