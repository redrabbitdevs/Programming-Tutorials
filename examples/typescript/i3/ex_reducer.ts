type State = { readonly total: number; readonly log: readonly string[] };
type Action = { readonly type: "add"; readonly amount: number };

function reduce(state: State, action: Action): State {
  return {
    total: state.total + action.amount,
    log: [...state.log, `${action.type} ${action.amount}`],
  };
}

const start: State = { total: 0, log: [] };
const end = reduce(reduce(start, { type: "add", amount: 2 }), {
  type: "add",
  amount: 5,
});

console.log(start.total, end.total);
console.log(end.log);
