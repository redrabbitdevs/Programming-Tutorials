type First<S> = S extends `${infer Head}${infer _Rest}` ? Head : never;

const face: First<"😀!"> = "😀";
console.log(face);
