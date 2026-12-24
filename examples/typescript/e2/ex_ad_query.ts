type User = { id: number; name: string; age: number };

class Query<Row, Picked extends keyof Row> {
  readonly #keys: readonly Picked[];
  readonly #filters: ((row: Row) => boolean)[];

  constructor(keys: readonly Picked[], filters: ((row: Row) => boolean)[]) {
    this.#keys = keys;
    this.#filters = filters;
  }

  select<K extends keyof Row>(...keys: K[]): Query<Row, K> {
    return new Query<Row, K>(keys, this.#filters);
  }

  where<K extends keyof Row>(key: K, value: Row[K]): Query<Row, Picked> {
    const test = (row: Row) => row[key] === value;
    return new Query(this.#keys, [...this.#filters, test]);
  }

  run(rows: readonly Row[]): Pick<Row, Picked>[] {
    return rows
      .filter((row) => this.#filters.every((test) => test(row)))
      .map((row) => {
        const picked = {} as Pick<Row, Picked>;
        for (const key of this.#keys) picked[key] = row[key];
        return picked;
      });
  }
}

function from<Row>(): Query<Row, never> {
  return new Query<Row, never>([], []);
}

const users: User[] = [
  { id: 1, name: "Ada", age: 36 },
  { id: 2, name: "Grace", age: 45 },
];

const names = from<User>().select("name").where("age", 36).run(users);
console.log(names, names[0]?.name.toUpperCase());

export function rejected(): void {
  // @ts-expect-error "36" is not a number
  from<User>().where("age", "36");
  // @ts-expect-error email is not a column
  from<User>().select("email");
  // @ts-expect-error only name was selected
  from<User>().select("name").run(users)[0]?.age;
}
