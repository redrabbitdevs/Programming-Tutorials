type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function half(n: number): Result<number, string> {
  return n % 2 === 0
    ? { ok: true, value: n / 2 }
    : { ok: false, error: `${n} is odd` };
}

for (const n of [8, 3]) {
  const result = half(n);
  console.log(result.ok ? result.value : result.error);
}
