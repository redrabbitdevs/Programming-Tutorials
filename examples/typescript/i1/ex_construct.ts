class Logger {
  readonly prefix: string;
  constructor(prefix: string) {
    this.prefix = prefix;
  }
}

function build<C extends new (arg: string) => object>(
  Ctor: C,
  arg: string,
): InstanceType<C> {
  return new Ctor(arg) as InstanceType<C>;
}

console.log(build(Logger, "app").prefix);
