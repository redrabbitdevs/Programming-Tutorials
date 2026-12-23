export type User = { id: number; name: string };

export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export function isUser(data: unknown): data is User {
  return typeof data === "object" && data !== null &&
    "id" in data && typeof data.id === "number" &&
    "name" in data && typeof data.name === "string";
}

export async function getUser(url: string): Promise<Result<User>> {
  const response = await fetch(url);
  if (!response.ok) return { ok: false, error: `HTTP ${response.status}` };
  const data: unknown = await response.json();
  if (!isUser(data)) return { ok: false, error: "bad shape" };
  return { ok: true, value: data };
}
