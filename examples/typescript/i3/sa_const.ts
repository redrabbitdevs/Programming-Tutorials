type Step = { readonly id: string; readonly next: string | null };

const steps = [
  { id: "cart", next: "pay" },
  { id: "pay", next: null },
] as const satisfies readonly Step[];

type StepId = (typeof steps)[number]["id"];

const current: StepId = "pay";
console.log(current, steps[0].next);
