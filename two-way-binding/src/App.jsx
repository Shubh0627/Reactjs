import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('Shubh')

  const SubmitHandler = (e) => {
    e.preventDefault(e)
    console.log(title);
    
    setTitle('')
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        SubmitHandler(e)
      }}>
        <input type="text" placeholder='Enter your name' value={title} onChange={(e)=>{setTitle(e.target.value)}} />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App