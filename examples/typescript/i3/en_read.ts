enum Level {
  Low,
  Medium,
  High,
}

enum Color {
  Red = "red",
  Green = "green",
}

console.log(Level.High, Level[2]);
console.log(Color.Red, Object.values(Color));
console.log(Object.keys(Level));
