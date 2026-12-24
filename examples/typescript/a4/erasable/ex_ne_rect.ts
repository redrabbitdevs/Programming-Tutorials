class Rect {
  width: number;
  height: number;
  area: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.area = width * height;
  }
}

console.log(new Rect(2, 3).area);
