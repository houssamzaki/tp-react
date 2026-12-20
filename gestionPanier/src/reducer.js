export function reducer(state = [], action) {
  switch (action.type) {
    case "add": {
      const id = (state.at(-1)?.id ?? 0) + 1;
      return [...state, { ...action.payload, id }];
    }
    case "update": {
      return state.map((item) =>
        item.id === action.payload.id ? { ...item, ...action.payload.item } : item
      );
    }
    case "delete": {
      return state.filter((item) => item.id !== action.payload);
    }
    default: {
      return state;
    }
  }
}
