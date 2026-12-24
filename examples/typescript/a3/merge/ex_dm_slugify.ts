import slugify from "./slugify.cjs";

const options: slugify.Options = { separator: "_" };
console.log(slugify("Hello, Typed World!"), slugify.separator);
console.log(slugify("Hello, Typed World!", options));
