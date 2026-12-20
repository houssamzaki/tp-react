export function reducer(state = [], action) {
  switch (action.type) {
    case "add": {
      const id = (state.at(-1)?.id ?? 0) + 1;
      return [...state, { ...action.payload, id }];
    }
    case "del":
      return state.filter((t) => action.payload != t.id);
    case "edit":
      return state.map((t) =>
        t.id == action.payload.id ? { ...t, ...action.payload } : t,
      );
    default:
      return state;
  }
}
