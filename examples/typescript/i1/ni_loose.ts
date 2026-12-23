function createLight<S extends string>(states: S[], start: S): S {
  return start;
}

console.log(createLight(["red", "green"], "blue"));
