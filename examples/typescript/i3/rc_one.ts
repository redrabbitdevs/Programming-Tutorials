type RequireAtLeastOne<T> = {
  [K in keyof T]-?: Required<Pick<T, K>> & Partial<Omit<T, K>>;
}[keyof T];

type Contact = RequireAtLeastOne<{ email?: string; phone?: string }>;

const byMail: Contact = { email: "ada@example.org" };
const both: Contact = { email: "a@b.org", phone: "555" };
// @ts-expect-error: neither field is present
const neither: Contact = {};

console.log(byMail, both, neither);
