type User = {
  id: number;
  role: "admin" | "member";
  address: { city: string; zip: string };
};

const role: User["role"] = "admin";
const city: User["address"]["city"] = "Cork";
const either: User["id" | "role"] = 7;

console.log(role, city, either);
