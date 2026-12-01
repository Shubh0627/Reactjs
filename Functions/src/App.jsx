import React from 'react'

const App = () => {

  function inputChanging(val) {
    console.log(val);
    
  }

  return (
    // <div>
    //   <button onClick={function(){
    //     console.log("hello guys")
    //   }}>Submit</button>
    // </div>
    <div className='w-full h-screen bg-black text-white'>
      <input onChange={function(elem){
        inputChanging(elem.target.value)
      }} type="text" placeholder='Enter name' />
    </div>
  )
}

export default App