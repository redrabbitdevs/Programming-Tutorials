import { createClient } from "./src/client.ts";
import { isUser } from "./src/user.ts";
import { startApi } from "./support/api.ts";

const api = await startApi();
const client = createClient({ baseUrl: api.url });

console.log(await client.post("/users", { name: "Grace" }, isUser));
api.state.failures = 1;
const second = await client.post("/users", { name: "Linus" }, isUser);
console.log(second.ok, api.state.requests);
api.stop();
