export function add(todo) {
  return {
    type: "add",
    payload: todo,
  };
}

export function edit(todo) {
  return {
    type: "edit",
    payload: todo,
  };
}

export function del(id) {
  return {
    type: "del",
    payload: id,
  };
}