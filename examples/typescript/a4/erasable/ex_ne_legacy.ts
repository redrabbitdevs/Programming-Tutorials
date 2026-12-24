const Status = { Active: 0, Blocked: 1 } as const;
type Status = (typeof Status)[keyof typeof Status];
const statusName: Record<Status, string> = { 0: "Active", 1: "Blocked" };

const Format = { prefix: "#" } as const;

class User {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}

const raw: unknown = 1;
console.log(statusName[raw as Status], Format.prefix, new User("ada").name);
