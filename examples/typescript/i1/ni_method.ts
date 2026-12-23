function transform<T>(options: {
  make(): T;
  use(value: T): void;
}): void {
  options.use(options.make());
}

transform({
  use(value) {
    console.log(value.toFixed(2));
  },
  make() {
    return 3;
  },
});
