function format(label: string, value: number): string {
  return `${label}=${value}`;
}

const shout: typeof format = (label, value) =>
  format(label, value).toUpperCase();

console.log(shout("size", 3));
