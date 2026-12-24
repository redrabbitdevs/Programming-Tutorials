import { emit } from "./lib/events.ts";

declare module "./lib/events.ts" {
  interface EventMap {
    login: { user: string };
  }
}

emit("login", { name: "ada" });
emit("signup", { user: "ada" });
