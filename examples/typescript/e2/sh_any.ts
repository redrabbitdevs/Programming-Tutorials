type Order = { id: number; total: number };

const data: any = JSON.parse('{"id": 7, "total": "19.90"}');
const order: Order = data;

try {
  console.log(order.total.toFixed(2));
} catch (error) {
  console.log(String(error));
}
