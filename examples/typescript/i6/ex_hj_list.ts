import { isUser } from "./hj_typed.ts";

function parseUsers(data: unknown): string {
  if (!Array.isArray(data) || !data.every(isUser)) return "invalid";
  return data.map((user) => user.name).join(",");
}

console.log(parseUsers([{ id: 1, name: "Ada" }, { id: 2, name: "Alan" }]));
console.log(parseUsers([{ id: "1", name: "Ada" }]));
