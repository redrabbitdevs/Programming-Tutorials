function values<T, K extends keyof T>(rows: T[], key: K): T[K][] {
  return rows.map((row) => row[key]);
}

const rows = [{ city: "Oslo", temperature: -3 }];
const temperatures: number[] = values(rows, "temperature");

console.log(temperatures);
