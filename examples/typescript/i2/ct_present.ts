type Present<T> = T extends null | undefined ? never : T;

const user: Present<string | null | undefined> = null;
console.log(user);
