export interface EventMap {}

type Handler<T> = (payload: T) => void;
const handlers = new Map<string, Handler<never>[]>();

export function on<K extends keyof EventMap>(
  name: K,
  handler: Handler<EventMap[K]>,
): void {
  handlers.set(name, [...(handlers.get(name) ?? []), handler]);
}

export function emit<K extends keyof EventMap>(
  name: K,
  payload: EventMap[K],
): void {
  for (const handler of handlers.get(name) ?? []) handler(payload as never);
}
