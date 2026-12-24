const Direction = { Up: 0, Down: 1 } as const;
type Direction = (typeof Direction)[keyof typeof Direction];

const directionName = Object.fromEntries(
  Object.entries(Direction).map(([name, value]) => [value, name]),
) as Record<Direction, keyof typeof Direction>;

function move(direction: Direction): string {
  return `moving ${directionName[direction]}`;
}

console.log(Direction.Down, move(Direction.Down));
console.log(Object.keys(Direction));
