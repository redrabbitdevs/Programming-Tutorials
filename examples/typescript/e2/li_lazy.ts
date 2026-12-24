type Tree = { value: number; children: Tree[] };

type DeepReadonly<T> = { readonly [K in keyof T]: DeepReadonly<T[K]> };

const tree: DeepReadonly<Tree> = {
  value: 1,
  children: [{ value: 2, children: [] }],
};

console.log(tree.children[0]?.children.length);
