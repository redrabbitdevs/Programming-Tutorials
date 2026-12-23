type Tree<T> = {
  value: T;
  children: Tree<T>[];
};

function show<T>(node: Tree<T>, indent = ""): void {
  console.log(indent + String(node.value));
  for (const child of node.children) {
    show(child, indent + "  ");
  }
}

const files: Tree<string> = {
  value: "src",
  children: [
    { value: "index.ts", children: [] },
    { value: "lib", children: [{ value: "util.ts", children: [] }] },
  ],
};

show(files);
