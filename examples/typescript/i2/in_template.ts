type ToNumber<S> =
  S extends `${infer N extends number}` ? N : never;

const port: ToNumber<"8080"> = 8080;
console.log(port);
