import type { Tally } from "./tally.ts";

type ResultsProps = { tally: Tally };

export function Results({ tally }: ResultsProps) {
  const rows = Object.entries(tally).toSorted(([, a], [, b]) => b - a);
  return (
    <ol>
      {rows.map(([option, count]) => (
        <li key={option}>
          {option}: {count}
        </li>
      ))}
    </ol>
  );
}
