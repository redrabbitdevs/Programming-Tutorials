type CamelCase<S extends string> =
  S extends `${infer Head}_${infer Tail}`
    ? `${Head}${CamelCase<Capitalize<Tail>>}`
    : S;

function camelCase<S extends string>(text: S): CamelCase<S> {
  const result = text.replace(/_(\w)/g, (_m, c: string) => c.toUpperCase());
  return result as CamelCase<S>;
}

const key: "userIdNumber" = camelCase("user_id_number");
console.log(key);
