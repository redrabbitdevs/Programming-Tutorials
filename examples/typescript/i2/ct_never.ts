type Loose<T> = T extends never ? "empty" : "not empty";
type Strict<T> = [T] extends [never] ? "empty" : "not empty";

const strict: Strict<never> = "empty";
const loose: Loose<never> = "empty";

console.log(strict, loose);
