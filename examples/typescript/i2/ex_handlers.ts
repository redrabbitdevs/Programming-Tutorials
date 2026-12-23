type Handlers<T> = {
  [K in keyof T as `on${Capitalize<string & K>}`]: (value: T[K]) => void;
};

const handlers: Handlers<{ name: string; count: number }> = {
  onName: (value) => console.log(value),
  onCount: (value) => console.log(value),
};

handlers.onName("Ada");
handlers.onCount(2);
