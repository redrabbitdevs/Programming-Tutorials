type FirstString<T> =
  T extends [infer Head extends string, ...unknown[]] ? Head : never;

const ok: FirstString<["id", 2]> = "id";
const no: FirstString<[2, "id"]> = "id";

console.log(ok, no);
