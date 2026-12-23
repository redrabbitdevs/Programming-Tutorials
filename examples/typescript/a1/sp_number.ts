type Size<S extends string> =
  S extends `${infer W extends number}x${infer H extends number}`
    ? [width: W, height: H]
    : never;

const hd: Size<"1920x1080"> = [1920, 1080];
const bad: Size<"widex1080"> = [0, 1080];

console.log(hd, bad);
