export type Unit = "m" | "km";

export declare class Distance {
  #private;
  constructor(metres: number);
  get km(): number;
  add(other: Distance): Distance;
}

export declare function distance(value: number, unit?: Unit): Distance;
export declare function distance(text: `${number}${Unit}`): Distance;
