import { DatabaseSync } from "node:sqlite";
import { usersTable, type UserId } from "./users_db.ts";

declare const brand: unique symbol;
export type OrderId = number & { readonly [brand]: "OrderId" };
export type OrderRow = { id: OrderId; userId: UserId; cents: number };

function toOrderRow(row: Record<string, unknown>): OrderRow {
  const { id, user_id, cents } = row;
  if (
    typeof id !== "number" ||
    typeof user_id !== "number" ||
    typeof cents !== "number"
  ) {
    throw new TypeError(`orders: unexpected row ${JSON.stringify(row)}`);
  }
  return { id: id as OrderId, userId: user_id as UserId, cents };
}

export function ordersTable(db: DatabaseSync) {
  db.exec(`CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id), cents INTEGER NOT NULL)`);
  const insert = db.prepare(
    "INSERT INTO orders (user_id, cents) VALUES (?, ?) RETURNING *",
  );
  const byUser = db.prepare("SELECT * FROM orders WHERE user_id = ?");
  return {
    add: (userId: UserId, cents: number): OrderRow =>
      toOrderRow(insert.get(userId, cents) ?? {}),
    forUser: (userId: UserId): OrderRow[] => byUser.all(userId).map(toOrderRow),
  };
}

const db = new DatabaseSync(":memory:");
const users = usersTable(db);
const orders = ordersTable(db);
const ada = users.add("ada@example.com");
const lin = users.add("lin@example.com");
orders.add(lin.id, 900);
orders.add(lin.id, 1250);
console.log(orders.forUser(lin.id), orders.forUser(ada.id));
