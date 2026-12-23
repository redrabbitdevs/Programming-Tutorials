function routes<const T extends readonly string[]>(paths: T): T {
  return paths;
}

const paths = routes(["/home", "/about"]);
paths.push("/admin");
