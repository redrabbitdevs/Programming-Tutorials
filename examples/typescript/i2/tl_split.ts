type Split<S extends string> =
  S extends `${infer Head}.${infer Rest}` ? [Head, ...Split<Rest>] : [S];

const parts: Split<"app.server.port"> = ["app", "server", "port"];

console.log(parts);
