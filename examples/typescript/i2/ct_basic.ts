type Kind<T> = T extends string ? "text" : "other";

const a: Kind<"hi"> = "text";
const b: Kind<42> = "other";

function kindOf<T>(value: T): Kind<T> {
  return (typeof value === "string" ? "text" : "other") as Kind<T>;
}

const c = kindOf("word");
console.log(a, b, c);
