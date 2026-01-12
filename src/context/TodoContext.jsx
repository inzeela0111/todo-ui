import { createContext, useReducer } from "react";
// import { useState } from "react"; 
import { TodoReducer } from "./TodoReducer";

const TodoContext = createContext()

export const TodoProvider = ({children}) => {

const initialState = {
  todos : [{id : 1 , text : "sample"}] ,
  edit : {todo :{} , isEdit : false}
}

 const [state , dispatch] = useReducer(TodoReducer , initialState)
    
    return(
        <TodoContext.Provider value={{...state , dispatch}}>
            {children}
        </TodoContext.Provider>
    )
}

export default TodoContext
