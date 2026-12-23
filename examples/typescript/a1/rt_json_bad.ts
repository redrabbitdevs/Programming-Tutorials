type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };

const saved: Json = {
  retries: 3,
  onFail: () => "retry",
};

console.log(saved);
