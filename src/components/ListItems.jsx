import React, { useContext } from 'react'
import TodoContext, { TodoProvider } from '../context/TodoContext'

const ListItems = ({todos}) => {

   const  { dispatch } = useContext(TodoContext)
  return (
  
     <li className="w-full border border-gray-200 p-5 my-2 relative">
        <p className="">{todos.id}</p>
        <h1 className="text-2xl text-amber-500">{todos.text}</h1>
        
        <div className="absolute right-2 bottom-3">
           <button  onClick={() => dispatch({type:"EDIT_TODO" , payload :todos})} className="bg-blue-500 cursor-pointer p-1 text-white mx-4 px-6 hover:bg-blue-600 ">Edit</button>
        <button onClick={()=> dispatch({type : "REMOVE_TODO", payload: todos.id})} className= "bg-red-500 p-1 px-3 text-white cursor-pointer hover:bg-red-600 ">Delete</button>
        </div>
      
      </li>
  )
}


export default ListItems