function openOrder(table: number, ...items: string[]) {
  return { table, items, open: true };
}

type Args = Parameters<typeof openOrder>;
type Order = ReturnType<typeof openOrder>;

const args: Args = [4, "tea", "cake"];
const order: Order = openOrder(...args);

console.log(order.table, order.items.length);
