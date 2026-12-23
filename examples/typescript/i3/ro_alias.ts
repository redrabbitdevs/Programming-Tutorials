type Counter = { count: number };
type Frozen = Readonly<Counter>;

function reset(counter: Counter): void {
  counter.count = 0;
}

const view: Frozen = { count: 5 };
reset(view);
console.log(view.count);
