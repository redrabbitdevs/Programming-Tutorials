export class Distance {
  #metres;

  constructor(metres) {
    this.#metres = metres;
  }

  get km() {
    return this.#metres / 1000;
  }

  add(other) {
    return new Distance(this.#metres + other.#metres);
  }
}

export function distance(value, unit = "m") {
  if (typeof value === "string") {
    const [, amount, suffix] = /^([\d.]+)(m|km)$/.exec(value);
    return distance(Number(amount), suffix);
  }
  return new Distance(unit === "km" ? value * 1000 : value);
}
