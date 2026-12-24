import assert from "node:assert/strict";
import { test } from "node:test";
import { format } from "../src/index.ts";
import { toKelvin } from "../src/temperature.ts";

test("formats a marathon in km", () => {
  assert.equal(format(42_195, "km"), "42.20 km");
});

test("converts to kelvin", () => {
  assert.equal(toKelvin(20), 293.15);
});
