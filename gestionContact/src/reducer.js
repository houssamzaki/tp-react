
const initialState = []

export function reducer(state = initialState, action){
    switch (action.type){
        case "add" : {
            const id = (state.at(-1)?.id ?? 0) + 1
            return [...state, {...action.payload, id}]
        }
        case "update" : {
            return state.map(c => c.id == action.id ? {...c, ...action.payload} : c)
        }
        case "delete" : {
            return state.filter( c => action.payload != c.id)
        }
        default:{
            return state
        }
    }
    
}