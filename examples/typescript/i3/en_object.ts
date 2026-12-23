const Level = {
  Low: 0,
  Medium: 1,
  High: 2,
} as const;

type Level = (typeof Level)[keyof typeof Level];

function isUrgent(level: Level): boolean {
  return level === Level.High;
}

console.log(isUrgent(Level.High), isUrgent(0));
console.log(Object.values(Level));
