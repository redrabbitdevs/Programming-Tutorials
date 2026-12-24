type Orders<U, All = U> = [U] extends [never]
  ? []
  : U extends unknown
    ? [U, ...Orders<Exclude<All, U>>]
    : never;

type Seat = "a" | "b" | "c";
const order: Orders<Seat> = ["a", "b"];
console.log(order);
