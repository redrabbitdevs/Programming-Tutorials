const Permission = { Read: 1, Write: 2, Run: 4 } as const;
type Name = keyof typeof Permission;

function names(mask: number): Name[] {
  const all = Object.keys(Permission) as Name[];
  return all.filter((name) => (mask & Permission[name]) !== 0);
}

console.log(names(Permission.Read | Permission.Run));
