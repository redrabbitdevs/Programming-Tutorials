function emit<E, K extends keyof E>(name: K, payload: E[K]): void {
  console.log(name, payload);
}

type Events = { save: { id: number }; error: string };

emit<Events, "save">("save", "disk full");
