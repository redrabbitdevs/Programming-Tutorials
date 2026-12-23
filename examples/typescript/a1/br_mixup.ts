type UserId = string;
type OrderId = string;

function cancelOrder(id: OrderId): string {
  return `cancelled order ${id}`;
}

const buyer: UserId = "u_17";
console.log(cancelOrder(buyer));
