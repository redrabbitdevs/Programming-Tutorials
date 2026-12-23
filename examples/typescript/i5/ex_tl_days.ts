const release = Temporal.PlainDate.from("2026-03-23");
const native = Temporal.PlainDate.from("2026-07-08");

console.log(release.until(native, { largestUnit: "day" }).days);
export {};
