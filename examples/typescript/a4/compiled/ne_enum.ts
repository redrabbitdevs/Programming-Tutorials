enum Direction {
  Up,
  Down,
}

enum Level {
  Info = "info",
  Error = "error",
}

console.log(Direction.Down, Direction[1], Level.Error);
console.log(Object.keys(Direction), Object.keys(Level));
