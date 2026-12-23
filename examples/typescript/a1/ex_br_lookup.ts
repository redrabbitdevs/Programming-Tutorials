import { orderId, userId, type UserId } from "./br_ids.ts";

const names = new Map<UserId, string>([[userId("u_1"), "Ada"]]);

function nameOf(id: UserId): string {
  return names.get(id) ?? "unknown";
}

console.log(nameOf(userId("u_1")), nameOf(userId("u_2")));
// @ts-expect-error an OrderId is not a UserId
nameOf(orderId("o_1"));
