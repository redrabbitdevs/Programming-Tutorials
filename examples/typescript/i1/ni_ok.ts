function createLight<S extends string>(
  states: S[],
  start: NoInfer<S>,
): S {
  return start;
}

console.log(createLight(["red", "green"], "green"));
