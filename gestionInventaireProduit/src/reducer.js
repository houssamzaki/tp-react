export function reducer(state = [{ id, name, price, qnt }], action) {
  switch (action.type) {
    case "add": {
      const id = (state.at(-1)?.id ?? 0) + 1;
      return [...state, { ...action.payload, id }];
    }
    case "edit": {
      return state.map((p) =>
        action.payload == p.id ? { ...p, ...action.payload } : p,
      );
    }
    case "delete": {
      return state.filter((p) => p.id != action.payload);
    }
    default :{
        return state
    }
  }
}
