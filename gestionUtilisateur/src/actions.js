export function create(user) {
  return {
    type: "create",
    payload: user,
  };
}

export function edit(id, user) {
  return {
    type: "edit",
    payload: { id, user },
  };
}

export function del(id) {
  return {
    type: "delete",
    payload: id,
  };
}
