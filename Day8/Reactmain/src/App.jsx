import React from 'react'
import { useState } from 'react'
import './App.css'

const App = () => {
  return (
    <div className='box'>
      <div className='style'>
      <h1>KLE BCA College</h1>
      </div>  

      <div className='button-style'>
        <button>Login</button>
        <button>Logout</button>
      </div>

      <div className='image-style'>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_qGM5E6WSek_yHeuA7XtjYQ4CZOtf-51gqg&s" alt="" />
      </div>
    </div>
  )
}

export default App
