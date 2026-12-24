import type { DatabaseSync } from "node:sqlite";

declare const brand: unique symbol;
export type UserId = number & { readonly [brand]: "UserId" };
export type UserRow = { id: UserId; email: string };

function toUserRow(row: Record<string, unknown>): UserRow {
  const { id, email } = row;
  if (typeof id !== "number" || typeof email !== "string") {
    throw new TypeError(`users: unexpected row ${JSON.stringify(row)}`);
  }
  return { id: id as UserId, email };
}

export function usersTable(db: DatabaseSync) {
  db.exec(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE)`);
  const insert = db.prepare(
    "INSERT INTO users (email) VALUES (?) RETURNING id, email",
  );
  const byId = db.prepare("SELECT id, email FROM users WHERE id = ?");
  return {
    add: (email: string): UserRow => toUserRow(insert.get(email) ?? {}),
    find(id: UserId): UserRow | undefined {
      const row = byId.get(id);
      return row === undefined ? undefined : toUserRow(row);
    },
  };
}
