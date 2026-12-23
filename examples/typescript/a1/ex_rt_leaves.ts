type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };

function countLeaves(value: Json): number {
  if (Array.isArray(value)) {
    return value.reduce((sum: number, item) => sum + countLeaves(item), 0);
  }
  if (value !== null && typeof value === "object") {
    return countLeaves(Object.values(value));
  }
  return 1;
}

const order: Json = { id: 7, items: ["pen", "ink"], gift: { note: null } };
console.log(countLeaves(order));
