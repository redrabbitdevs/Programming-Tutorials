import { createApp } from "./http.ts";
import { createStore } from "./store.ts";

const port = Number(process.env.PORT ?? 3000);
createApp(createStore()).listen(port, () => {
  console.log(`Link shortener on http://localhost:${port}/`);
});
