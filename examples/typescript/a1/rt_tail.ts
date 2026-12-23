type Zeros<N extends number, Acc extends 0[] = []> =
  Acc["length"] extends N ? Acc : Zeros<N, [...Acc, 0]>;

const size: Zeros<999>["length"] = 999;
console.log(size);
