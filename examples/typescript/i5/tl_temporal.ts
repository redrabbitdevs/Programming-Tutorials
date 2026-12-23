const start = Temporal.PlainDate.from("2026-03-23");
const next = start.add({ days: 30 });

console.log(next.toString());
export {};
