type Tree = { value: number; children: Tree[] };

type Depth<T, Seen extends 0[] = []> = T extends { children: (infer C)[] }
  ? Depth<C, [...Seen, 0]>
  : Seen["length"];

const levels: Depth<Tree> = 3;
console.log(levels);
