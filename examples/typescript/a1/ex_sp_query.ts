type QueryKeys<Q extends string> =
  Q extends `${infer Key}=${string}&${infer Rest}`
    ? Key | QueryKeys<Rest>
    : Q extends `${infer Key}=${string}`
      ? Key
      : never;

type Keys = QueryKeys<"page=2&sort=name&dir=asc">;

const keys: Keys[] = ["page", "sort", "dir"];
const params = new URLSearchParams("page=2&sort=name&dir=asc");
console.log(keys.map((key) => params.get(key)));
