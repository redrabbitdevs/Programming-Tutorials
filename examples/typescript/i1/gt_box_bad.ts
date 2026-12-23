type Box<T> = { value: T };

const count: Box = { value: 3 };
console.log(count.value);
