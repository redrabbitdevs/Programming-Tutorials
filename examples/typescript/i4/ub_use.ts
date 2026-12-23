import { parseUser } from "./ub_parse.ts";

const inputs = [
  '{"name": "Ada", "age": 36, "admin": true}',
  '{"name": "Lin", "age": "41"}',
  "null",
];

for (const text of inputs) {
  try {
    console.log(parseUser(JSON.parse(text)));
  } catch (error) {
    console.log((error as Error).message);
  }
}
