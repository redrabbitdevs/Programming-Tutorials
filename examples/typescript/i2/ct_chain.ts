type Zero<T> = T extends string ? "" : T extends number ? 0 : false;

function zero<T extends string | number | boolean>(sample: T): Zero<T> {
  const result =
    typeof sample === "string" ? "" : typeof sample === "number" ? 0 : false;
  return result as Zero<T>;
}

console.log(JSON.stringify([zero("x"), zero(5), zero(true)]));
