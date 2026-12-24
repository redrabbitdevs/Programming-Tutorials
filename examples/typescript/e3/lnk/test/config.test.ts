import assert from "node:assert/strict";
import { it } from "node:test";
import { readPort } from "../server/config.ts";

it("reads PORT, with 3000 as the default", () => {
  assert.equal(readPort({}), 3000);
  assert.equal(readPort({ PORT: "8080" }), 8080);
});

it("rejects a PORT that is not a port number", () => {
  for (const PORT of ["", "eighty", "80.5", "0", "70000"]) {
    assert.throws(() => readPort({ PORT }), /PORT must be a number/);
  }
});
