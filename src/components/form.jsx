import React, { useContext, useEffect, useState } from 'react'
import TodoContext, { TodoProvider } from '../context/TodoContext'

const form = () => {

  const {edit , dispatch} = useContext(TodoContext)
  const [text , setText] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    // saveTodo({id:crypto.randomUUID() ,text:text})
    // setText("")
    if(!edit.isEdit){
      //save
      dispatch({type : "SAVE_TODO" , payload : {id:crypto.randomUUID() ,text:text}})
    }else{
      //update
      dispatch({type : "UPDATE_TODO" , payload : {id: edit.todo.id , text : text} })
     
    }
    setText("")
  }

  useEffect(()=>{
    setText(edit.todo.text)
  },[edit])
// console.log(edit)


  return (
     <form onSubmit={(e) => handleSubmit(e)} className="border border-gray-400 p-5 rounded-xl">
        <input value={text} onChange={(e)=>setText(e.target.value)} type="text" placeholder="Enter Todo" className="border border-gray-300 p-2.5 w-full my-4 cursor-pointer" />
        <button  className=" w-full bg-green-500 p-2.5 cursor-pointer text-white text-[18px] font-semibold tracking-wide hover:bg-green-600">Save</button>
      </form>
  )
}

export default form
