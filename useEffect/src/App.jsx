import React, { useEffect, useState } from 'react'

const App = () => {

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function aChanging(){
    console.log('A ki value change ho gayi');
  }

  function bChanging(){
    console.log('B is value change ho gayi');
  }

  useEffect(function(){
    aChanging()
  },[a])

  useEffect(function(){
    bChanging()
  },[b])

  return (
    <div className='w-full h-screen bg-black text-white p-4'>
      <h1 className='text-2xl'>A is {a}</h1>
      <h1 className='text-2xl'>B is {b}</h1>
      <button onClick={() => {
        setA(a + 1)
      }} className='bg-white text-black px-5 py-3'>change A</button>
      <button onClick={()=> {
        setB(b - 1)
      }} className='bg-white text-black px-5 py-3 ml-4'>Change B</button>
    </div>
  )
}

export default App