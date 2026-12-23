function upper<This>(
  _value: undefined,
  _context: ClassFieldDecoratorContext<This, string>,
) {
  return (initial: string): string => initial.toUpperCase();
}

class Ticket {
  @upper code = "ab-12";
  @upper gate = "c4";
}

const ticket = new Ticket();
console.log(ticket.code, ticket.gate);
