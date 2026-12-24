export class Counter {
  count = 0;

  increment(step = 1): number {
    this.count = this.clamp(this.count + step);
    return this.count;
  }

  private clamp(value: number) {
    return Math.min(value, 10);
  }
}

const counter = new Counter();
counter.increment(7);
console.log(counter.increment(7));
