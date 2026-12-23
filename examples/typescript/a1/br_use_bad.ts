import { orderId, userId, type OrderId } from "./br_ids.ts";

function cancelOrder(id: OrderId): string {
  return `cancelled order ${id}`;
}

cancelOrder(userId("u_17"));
cancelOrder("o_42");
console.log(orderId("o_1"));
