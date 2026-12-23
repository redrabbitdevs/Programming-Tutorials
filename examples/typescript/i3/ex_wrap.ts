function logged<F extends (...args: never[]) => unknown>(fn: F) {
  let calls = 0;
  const run = (...args: Parameters<F>) => {
    calls += 1;
    return fn(...args) as ReturnType<F>;
  };
  return { run, count: () => calls };
}

const add = logged((a: number, b: number) => a + b);
console.log(add.run(2, 3).toFixed(1));
console.log(add.run(4, 4), add.count());
