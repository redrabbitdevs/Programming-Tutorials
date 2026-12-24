import { DatabaseSync } from "node:sqlite";
import { ordersTable } from "./ex_bd_orders.ts";
import { usersTable } from "./users_db.ts";

const db = new DatabaseSync(":memory:");
const users = usersTable(db);
const order = ordersTable(db).add(users.add("ada@example.com").id, 500);
console.log(users.find(order.id));
