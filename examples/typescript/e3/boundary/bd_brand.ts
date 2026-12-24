import { DatabaseSync } from "node:sqlite";
import { usersTable } from "./users_db.ts";

const users = usersTable(new DatabaseSync(":memory:"));
console.log(users.find(1));
