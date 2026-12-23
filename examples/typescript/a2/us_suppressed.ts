const flaky: Disposable = {
  [Symbol.dispose]() {
    throw new Error("cleanup failed");
  },
};

try {
  using resource = flaky;
  throw new Error("work failed");
} catch (error) {
  if (error instanceof SuppressedError) {
    const cleanup = error.error as Error;
    const work = error.suppressed as Error;
    console.log(cleanup.message, "|", work.message);
  }
}
