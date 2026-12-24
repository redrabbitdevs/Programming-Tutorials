const words: string[] = [];

const first = words[0];

try {
  console.log(first.toUpperCase());
} catch (error) {
  console.log(String(error));
}
