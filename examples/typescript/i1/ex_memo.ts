class Memo<V> {
  #values = new Map<string, V>();

  get(key: string, make: () => V): V {
    let value = this.#values.get(key);
    if (value === undefined) {
      value = make();
      this.#values.set(key, value);
    }
    return value;
  }
}

const memo = new Memo<number>();
const make = () => {
  console.log("computing");
  return 1;
};
const one = memo.get("a", make);
console.log(one);
console.log(memo.get("a", make));
