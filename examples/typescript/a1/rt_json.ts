type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };

const config: Json = {
  name: "shop",
  port: 8080,
  tags: ["web", "api"],
  db: { host: "localhost", replica: null },
};

console.log(JSON.stringify(config));
