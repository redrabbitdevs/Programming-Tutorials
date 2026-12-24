import { DatabaseSync } from "node:sqlite";
import { usersTable } from "./users_db.ts";

const users = usersTable(new DatabaseSync(":memory:"));
const ada = users.add("ada@example.com");
console.log(ada, users.find(ada.id));
