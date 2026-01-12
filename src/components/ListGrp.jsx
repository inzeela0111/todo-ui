import React, { useContext } from 'react'
import ListItems from './ListItems'
import TodoContext, { TodoProvider } from '../context/TodoContext'

const ListGrp = () => {

  // const {clearAllTodos , removeTodo , editTodo } = useContext(TodoProvider)
 
const {todos, dispatch} = useContext (TodoContext)

//  console.log(clearAllTodos)

if(todos.length === 0){
return (
<h1 className='text-center m-10 text-red-500 font-bold '>No Todos Yet</h1>
)
}

 return (
<>
  
   <button onClick={() => dispatch({type:"CLEAR_ALL"})} className='w-full text-center my-3 bg-red-500 text-white p-2 cursor-pointer hover:bg-red-600 text-[18px]'>Clear All</button>

   <ul className="my-6 list-none">

     {
      todos.map((todos)=>{
        return(
          <ListItems key ={todos.id} todos = {todos} />
        )
      })
     }
    
   </ul>
</>
  )
}

export default ListGrp