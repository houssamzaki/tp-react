export function create(pro) {
  return {
    type: "create",
    payload: pro,
  };
}
export function edit(id, pro) {
  return {
    type: "edit",
    payload: { id, pro },
  };
}
export function del(id) {
  return {
    type: "delete",
    payload: id,
  };
}
