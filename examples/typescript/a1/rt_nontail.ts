type Zeros<N extends number, Acc extends 0[] = []> =
  Acc["length"] extends N ? [] : [0, ...Zeros<N, [...Acc, 0]>];

const size: Zeros<60>["length"] = 60;
console.log(size);
