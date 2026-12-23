declare const brand: unique symbol;
type Email = string & { readonly [brand]: "Email" };

function email(raw: string): Email {
  const trimmed = raw.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+$/.test(trimmed)) {
    throw new Error(`invalid email: ${raw}`);
  }
  return trimmed as Email;
}

function sendWelcome(to: Email): string {
  return `welcome mail to ${to}`;
}

console.log(sendWelcome(email("  Ada@Example.com ")));
// @ts-expect-error a plain string has not been checked
sendWelcome("ada@example.com");
