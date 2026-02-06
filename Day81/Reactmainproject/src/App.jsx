import React, { useState } from 'react'
import Navbar from './Components/Navbar'

const App = () => {
  const[state,setState]=useState(false)
  return (
    <div>
      
      
      {state?
       
        <Navbar state={state} statefun={setState}/>: <Navbar state={state} statefun={setState}/>}

        
      
      
      

     
      </div>
  )

}
    



export default App
