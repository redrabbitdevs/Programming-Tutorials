const sizes = { small: 250, medium: 350, large: 450 };

type Size = keyof typeof sizes;

function volume(size: Size): number {
  return sizes[size];
}

console.log(volume("medium"));
console.log(Object.keys(sizes));
