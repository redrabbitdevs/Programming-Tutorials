function open(name: string): Disposable {
  console.log(`open ${name}`);
  return { [Symbol.dispose]: () => console.log(`close ${name}`) };
}

function openAll(names: string[]): DisposableStack {
  using stack = new DisposableStack();
  for (const name of names) {
    if (name === "") throw new Error("empty name");
    stack.use(open(name));
  }
  return stack.move();
}

{
  using files = openAll(["a.txt", "b.txt"]);
  console.log("working with both");
}

try {
  openAll(["c.txt", ""]);
} catch (error) {
  console.log(String(error));
}
