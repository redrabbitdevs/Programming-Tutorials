function createLight<S extends string>(
  states: S[],
  start: NoInfer<S>,
): void {
  console.log(start);
}

createLight(["red", "green"], "green");
