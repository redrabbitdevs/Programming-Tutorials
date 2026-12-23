type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

type AgeError = "not-a-number" | "negative";

function parseAge(text: string): Result<number, AgeError> {
  const age = Number(text);
  if (Number.isNaN(age)) return { ok: false, error: "not-a-number" };
  if (age < 0) return { ok: false, error: "negative" };
  return { ok: true, value: age };
}

for (const text of ["36", "-1", "x"]) {
  const result = parseAge(text);
  console.log(result.ok ? result.value + 1 : result.error);
}
