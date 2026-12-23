function createMachine<S extends string>(machine: {
  states: S[];
  initial: NoInfer<S>;
  next: Record<NoInfer<S>, NoInfer<S>>;
}): S {
  return machine.next[machine.initial];
}

const after = createMachine({
  states: ["on", "off"],
  initial: "off",
  next: { on: "off", off: "on" },
});

console.log(after);
