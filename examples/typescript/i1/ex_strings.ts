const mixed = ["a", 1, "b", true];
const words: string[] = mixed.filter((item) => typeof item === "string");
console.log(words.join("-"));
