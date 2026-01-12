import Navbar from "./components/Navbar"
import Form from "./components/form"
import ListGrp from "./components/ListGrp"
import ListItems from "./components/ListItems"
import Footer from "./components/Footer"
import { useState } from "react"


const App = () =>{

  return(
    <>
    <Navbar/>
    
     <div className="p-10 min-h-screen">
       <Form />
       <ListGrp /> 
     </div>
     <Footer />

    </>
  )
}

export default App