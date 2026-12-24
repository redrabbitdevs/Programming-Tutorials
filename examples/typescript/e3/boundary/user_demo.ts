import { parseUser } from "./user.ts";

const bodies = [
  '{"id": 7, "email": "ada@example.com", "nickname": "ada"}',
  '{"id": "7", "email": "ada@example.com"}',
];
for (const body of bodies) {
  try {
    console.log(parseUser(JSON.parse(body)));
  } catch (error) {
    console.log(String(error));
  }
}
