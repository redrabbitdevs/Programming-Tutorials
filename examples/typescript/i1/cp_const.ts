function routes<const T extends readonly string[]>(paths: T): T {
  return paths;
}

const paths = routes(["/home", "/about"]);
const home: "/home" = paths[0];

console.log(home);
console.log(paths.length);
