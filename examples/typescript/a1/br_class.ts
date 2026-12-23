class Meters {
  #brand = true;
  readonly value: number;
  constructor(value: number) {
    this.value = value;
  }
}

class Feet {
  #brand = true;
  readonly value: number;
  constructor(value: number) {
    this.value = value;
  }
}

const height: Meters = new Feet(6);
console.log(height.value);
