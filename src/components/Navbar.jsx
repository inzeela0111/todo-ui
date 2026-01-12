import { useContext } from "react";
import Logo from "../assets/react.svg";
import TodoContext from "../context/TodoContext";

const Navbar = ({title = "React Todo"}) => {
  const {todos} = useContext(TodoContext)
  return (
    <nav className="bg-amber-300 p-4">
      <div className="flex  items-center">
      <img src={Logo}alt="react_logo" />
      <h1 className=" text-white mx-2 text-[20px]">React Todo-App</h1>
      </div>
     </nav>
  )
}

export default Navbar
