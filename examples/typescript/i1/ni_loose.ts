function createLight<S extends string>(states: S[], start: S): void {
  console.log(start);
}

createLight(["red", "green"], "blue");
