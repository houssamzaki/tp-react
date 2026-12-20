export function add(contact){
    return {
        type: "add",
        payload: contact
    }
}

export function update(id, contact){
    return {
        type : "update",
        paylod: {
            id, contact
        }
    }
}

export function del(id){
    return {
        type : "delete",
        paylod : id
    }
}