type Without<T, Name> = {
  [K in keyof T as K extends Name ? never : K]: T[K];
};

type Account = { id: number; password: string };

const safe: Without<Account, "password"> = { id: 7 };
console.log(safe);
