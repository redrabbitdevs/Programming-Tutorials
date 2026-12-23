type Num<S> = S extends `${infer N extends number}` ? N : never;

type Version<S extends string> =
  S extends `${infer A}.${infer B}.${infer C}`
    ? [major: Num<A>, minor: Num<B>, patch: Num<C>]
    : never;

const node: Version<"26.11.1"> = [26, 11, 1];
// @ts-expect-error two parts are not a version
const short: Version<"26.11"> = [26, 11, 0];

console.log(node, short);
