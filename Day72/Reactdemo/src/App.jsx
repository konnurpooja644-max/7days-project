import React from 'react'
import { useState } from 'react'

const App = () => {
  const[isLoggedln,setlsLoggedln]=useState(false);

  return (
    <div>
      <h1>{isLoggedln?'Login':'Logout'}</h1>
      <button onClick={()=>setlsLoggedln(! isLoggedln)}>
        Google
      </button>
    </div>
  );
}

export default App