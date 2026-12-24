import { loadConfig } from "./env.ts";

console.log(loadConfig({ DATABASE_URL: "file:shop.db" }));
const broken = [
  { PORT: "eighty", DATABASE_URL: "file:shop.db" },
  { PORT: "8080" },
  { DATABASE_URL: "file:shop.db", LOG_LEVEL: "verbose" },
];
for (const env of broken) {
  try {
    loadConfig(env);
  } catch (error) {
    console.log(String(error));
  }
}
