export function add(item) {
  return {
    type: "add",
    payload: item,
  };
}

export function update(id, item) {
  return {
    type: "update",
    payload: { id, item },
  };
}

export function del(id) {
  return {
    type: "delete",
    payload: id,
  };
}
