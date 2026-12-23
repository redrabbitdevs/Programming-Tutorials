function createMachine<S extends string>(machine: {
  states: S[];
  initial: NoInfer<S>;
  next: Record<NoInfer<S>, NoInfer<S>>;
}): S {
  return machine.next[machine.initial];
}

console.log(
  createMachine({
    states: ["on", "off"],
    initial: "off",
    next: { on: "off", off: "on" },
  }),
);
