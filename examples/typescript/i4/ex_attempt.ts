type Result<T> = { ok: true; value: T } | { ok: false; error: Error };

function attempt<T>(fn: () => T): Result<T> {
  try {
    return { ok: true, value: fn() };
  } catch (error) {
    const wrapped =
      error instanceof Error ? error : new Error(String(error));
    return { ok: false, error: wrapped };
  }
}

for (const text of ["[1]", "["]) {
  const result = attempt<unknown>(() => JSON.parse(text));
  console.log(result.ok ? result.value : result.error.name);
}
