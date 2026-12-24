import { useState } from "react";
import { leader, vote, type Tally } from "./tally.ts";

type PollProps = { question: string; options: readonly string[] };

export function Poll({ question, options }: PollProps) {
  const [tally, setTally] = useState<Tally>({});
  return (
    <section>
      <h2>{question}</h2>
      {options.map((option) => (
        <button key={option} onClick={() => setTally(vote(tally, option))}>
          {option} ({tally[option] ?? 0})
        </button>
      ))}
      <p>Leading: {leader(tally) ?? "nobody yet"}</p>
    </section>
  );
}
