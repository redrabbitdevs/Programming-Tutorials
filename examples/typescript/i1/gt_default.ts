class Tag<T = string> {
  readonly value: T;
  constructor(value: T) {
    this.value = value;
  }
}

const plain: Tag = new Tag("new");
const numbered: Tag<number> = new Tag(5);

console.log(plain.value.toUpperCase(), numbered.value.toFixed(1));
