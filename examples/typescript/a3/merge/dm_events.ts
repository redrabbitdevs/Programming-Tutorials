import { emit, on } from "./lib/events.ts";

declare module "./lib/events.ts" {
  interface EventMap {
    login: { user: string };
    logout: { user: string; reason: "timeout" | "manual" };
  }
}

on("login", ({ user }) => console.log(`${user} logged in`));
on("logout", (event) => console.log(`${event.user}: ${event.reason}`));

emit("login", { user: "ada" });
emit("logout", { user: "ada", reason: "timeout" });
