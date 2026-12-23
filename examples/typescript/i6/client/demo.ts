import { createClient } from "./src/client.ts";
import { isUser } from "./src/user.ts";
import { startApi } from "./support/api.ts";

const api = await startApi();
const client = createClient({ baseUrl: api.url });

console.log(await client.get("/users/1", isUser));
console.log(await client.get("/users/9", isUser));
api.state.failures = 2;
const retried = await client.get("/users/2", isUser);
console.log(retried.ok, api.state.requests);
api.stop();
