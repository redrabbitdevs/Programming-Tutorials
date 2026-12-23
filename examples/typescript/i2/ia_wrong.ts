type User = { id: number; role: "admin" | "member" };

const role: User["roles"] = "admin";
console.log(role);
