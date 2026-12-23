export interface User {
  id: number;
  name: string;
}

export type Guard<T> = (data: unknown) => data is T;

export function isUser(data: unknown): data is User {
  return typeof data === "object" && data !== null &&
    "id" in data && typeof data.id === "number" &&
    "name" in data && typeof data.name === "string";
}

export function isUsers(data: unknown): data is User[] {
  return Array.isArray(data) && data.every(isUser);
}
