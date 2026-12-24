import { readPort } from "./config.ts";
import { createApp } from "./http.ts";
import { createStore } from "./store.ts";

const port = readPort(process.env);
createApp(createStore()).listen(port, () => {
  console.log(`Link shortener on http://localhost:${port}/`);
});
