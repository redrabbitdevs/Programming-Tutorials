type TrimStart<S extends string> =
  S extends ` ${infer Rest}` ? TrimStart<Rest> : S;
type TrimEnd<S extends string> =
  S extends `${infer Rest} ` ? TrimEnd<Rest> : S;
type Trim<S extends string> = TrimEnd<TrimStart<S>>;

const word: Trim<"   ready  "> = "ready";
console.log(JSON.stringify(word));
