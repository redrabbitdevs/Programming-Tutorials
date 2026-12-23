const fields = ["name", "email"] as const;

type Field = (typeof fields)[number];
type EventName = `on${Capitalize<Field>}Change`;

const handlers: Record<EventName, () => string> = {
  onNameChange: () => "name changed",
  onEmailChange: () => "email changed",
};

console.log(handlers.onEmailChange());
