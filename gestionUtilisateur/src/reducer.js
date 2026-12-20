export function reducer(state = [], action) {
  switch (action.type) {
    case "create": {
      const id = (state.at(-1)?.id ?? 0) + 1;
      return [...state, { ...action.payload, id }];
    }
    case "edit": {
      return state.map((u) =>
        u.id === action.payload.id ? { ...u, ...action.payload.user } : u
      );
    }
    case "delete": {
      return state.filter((u) => u.id !== action.payload);
    }
    default: {
      return state;
    }
  }
}
