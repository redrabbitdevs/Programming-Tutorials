type Reverse<S extends string, Done extends string = ""> =
  S extends `${infer Head}${infer Rest}`
    ? Reverse<Rest, `${Head}${Done}`>
    : Done;

function reverse<S extends string>(text: S): Reverse<S> {
  return [...text].reverse().join("") as Reverse<S>;
}

const ten = "abcdefghij";
const word: "desserts" = reverse("stressed");
const long = reverse(`${ten}${ten}${ten}${ten}${ten}${ten}` as const);
const tail: `jihgfedcba${string}` = long;
console.log(word, long.length, tail.slice(0, 3));
