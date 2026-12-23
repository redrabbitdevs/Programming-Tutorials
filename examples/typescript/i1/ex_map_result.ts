type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function mapResult<T, U, E>(
  result: Result<T, E>,
  change: (value: T) => U,
): Result<U, E> {
  return result.ok ? { ok: true, value: change(result.value) } : result;
}

function check(n: number): Result<number, string> {
  return n > 0 ? { ok: true, value: n } : { ok: false, error: "no" };
}

console.log(mapResult(check(4), (n) => n * 2));
console.log(mapResult(check(0), (n) => n * 2));
