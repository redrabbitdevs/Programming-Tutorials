let depth = 0;

function section(name: string): Disposable {
  console.log(`${"  ".repeat(depth)}start ${name}`);
  depth += 1;
  return {
    [Symbol.dispose]() {
      depth -= 1;
      console.log(`${"  ".repeat(depth)}end ${name}`);
    },
  };
}

function build(): void {
  using _build = section("build");
  {
    using _compile = section("compile");
  }
  using _bundle = section("bundle");
}

build();
