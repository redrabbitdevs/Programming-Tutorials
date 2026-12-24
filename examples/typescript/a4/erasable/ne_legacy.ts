enum Status {
  Active,
  Blocked,
}

namespace Format {
  export const prefix = "#";
}

class User {
  constructor(public name: string) {}
}

const raw: unknown = 1;
console.log(Status[<number>raw], Format.prefix, new User("ada").name);
