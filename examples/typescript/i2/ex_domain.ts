type Domain<S> = S extends `${string}@${infer D}` ? D : never;

const domain: Domain<"ada@example.org"> = "example.org";
console.log(domain);
