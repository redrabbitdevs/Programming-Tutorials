const sizes = { small: 250, large: 450 };

function volume(size: string): number {
  return sizes[size];
}

console.log(volume("small"));
