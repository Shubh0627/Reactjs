import React from 'react'
import { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(10)
  const [username, setUsername] = useState('Shubh')

  function changeNum(){
    setNum(20);
    setUsername('Shivam')
  }

  // const[num, setNum] =useState(0)

  // function increaseNum(){
  //   setNum(num+1)
  // }

  // function decreaseNum(){
  //   setNum(num-1)
  // }

  // function increaseBy5(){
  //   setNum(num+5)
  // }


  return (
    // <div className='bg-black w-[100%] h-screen text-white p-[40px]  '>
    //   <h1 className='text-8xl py-[10px] bg-amber-800 w-[200px] h-[130px] text-center ml-[103px]'>{num}</h1>
    //   <button onClick={increaseNum} className='w-[120px] h-[80px] bg-blue-300 mt-[20px]'>Increase</button>
    //   <button onClick={decreaseNum} className='w-[120px] h-[80px]  bg-pink-300 ml-[20px]'>Decrease</button>
    //   <button onClick={increaseBy5} className='w-[120px] h-[80px] bg-olive-500 ml-[20px]'>Increase By 5</button>
    // </div>

    <div className='w-100% h-screen bg-black text-white'>
      <h1>Value of num is {num} <br /> value of user is {username}</h1>
      <button className='w-[50px] h-[40px] text-white bg-blue-400' onClick={changeNum}>Click</button>
    </div>
  )
}

export default App