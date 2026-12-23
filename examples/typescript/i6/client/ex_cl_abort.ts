import { createClient } from "./src/client.ts";
import { isUser } from "./src/user.ts";
import { startApi } from "./support/api.ts";

const api = await startApi();
api.state.failures = 5;
const stop = new AbortController();
const client = createClient({
  baseUrl: api.url,
  wait: (_ms, signal) => {
    stop.abort();
    signal?.throwIfAborted();
    return Promise.resolve();
  },
});

console.log(await client.get("/users/1", isUser, stop.signal));
console.log(api.state.requests);
api.stop();
