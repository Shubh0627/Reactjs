import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(10)

  // const btnClicked = () => {
  //   const newNum = {...num};
  //   newNum.user = 'Shivam'
  //   setNum(newNum)
  // }

  // const btnClicked = () => {
  //   const newNum = [...num]
  //   newNum.push(99)
  //   setNum(newNum)
  // }

  //Batch Updates
  const btnClicked = () => {
    setNum(prev => (prev + 1))
    setNum(prev => (prev + 1))
    setNum(prev => (prev + 1))
  }
  

  return (
    // <div>
    //   <h1>{num.user}, {num.age}</h1>
    //   <button onClick={btnClicked}>Click</button>
    // </div>

    // <div>
    //   <h1>{num}</h1>
    //   <button onClick={btnClicked}>Click</button>
    // </div>

    //Batch updates
    <div>
      <h1>{num}</h1>
      <button onClick={btnClicked}>Click</button>
    </div>
  )
}

export default App