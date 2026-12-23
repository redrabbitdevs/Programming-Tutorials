import { orderId, userId, type OrderId } from "./br_ids.ts";

function cancelOrder(id: OrderId): string {
  return `cancelled order ${id}`;
}

console.log(cancelOrder(orderId("o_42")));
console.log(userId("u_17").toUpperCase());

try {
  orderId("u_17");
} catch (error) {
  console.log(String(error));
}
