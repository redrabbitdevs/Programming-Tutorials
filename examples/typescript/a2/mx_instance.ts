type Constructor<T = object> = new (...args: any[]) => T;

function Timestamped<Base extends Constructor>(base: Base) {
  return class extends base {
    createdAt = new Date(Date.UTC(2026, 0, 1));
  };
}

class Note {
  text = "buy milk";
}

const StampedNote = Timestamped(Note);
type StampedNote = InstanceType<typeof StampedNote>;

function describe(note: StampedNote): string {
  return `${note.text} (${note.createdAt.getUTCFullYear()})`;
}

console.log(describe(new StampedNote()));
