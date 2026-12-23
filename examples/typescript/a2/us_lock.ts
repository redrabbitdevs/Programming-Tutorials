class Guard implements Disposable {
  #name: string;

  constructor(name: string) {
    this.#name = name;
    console.log(`lock ${name}`);
  }

  [Symbol.dispose](): void {
    console.log(`unlock ${this.#name}`);
  }
}

function transfer(): void {
  using from = new Guard("from");
  using to = new Guard("to");
  console.log("moving money");
}

transfer();
