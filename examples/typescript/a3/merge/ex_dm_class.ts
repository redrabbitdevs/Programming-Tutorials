class Celsius {
  value: number;

  constructor(value: number) {
    this.value = value;
  }
}

interface Celsius {
  format(): string;
}

Celsius.prototype.format = function () {
  return `${this.value} °C`;
};

console.log(new Celsius(21.5).format());
