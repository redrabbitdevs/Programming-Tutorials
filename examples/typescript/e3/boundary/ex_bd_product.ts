import type { Product } from "./product.js";

function fail(message: string): never {
  throw new TypeError(message);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStrings(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((t) => typeof t === "string");
}

const FIELDS = new Set(["sku", "price", "tags"]);

export function parseProduct(value: unknown): Product {
  if (!isRecord(value)) fail("expected an object");
  const extra = Object.keys(value).find((key) => !FIELDS.has(key));
  if (extra !== undefined) fail(`unexpected field: ${extra}`);
  const { sku, price, tags } = value;
  if (typeof sku !== "string") fail("sku: not a string");
  if (typeof price !== "number" || !Number.isInteger(price) || price < 0) {
    fail("price: not a whole number of cents");
  }
  if (!isStrings(tags)) fail("tags: not a list of strings");
  return { sku, price, tags };
}

const inputs = [
  '{"sku": "A1", "price": 250, "tags": ["tea"]}',
  '{"sku": "A1", "price": 2.5, "tags": []}',
  '{"sku": "A1", "price": 250, "tags": [], "color": "red"}',
];
for (const text of inputs) {
  try {
    console.log(parseProduct(JSON.parse(text)));
  } catch (error) {
    console.log(String(error));
  }
}
