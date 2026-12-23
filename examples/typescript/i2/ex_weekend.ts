const weekend = ["sat", "sun"] as const;
type Day = (typeof weekend)[number];

function isWeekend(text: string): text is Day {
  return weekend.some((day) => day === text);
}

console.log(isWeekend("sun"));
console.log(isWeekend("mon"));
