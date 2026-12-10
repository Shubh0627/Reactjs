import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar2 = () => {

    const navigate = useNavigate()

  return (
    <div className='text-3xl bg-emerald-700 text-white font-bold'>
        <button onClick={()=>{
        navigate('/')
      }} className='bg-indigo-900 px-5 py-2 rounded m-2 cursor-pointer active:scale-95'>Return to Home Page</button>
      <button onClick={()=>{
        navigate(-1)
      }} className='bg-indigo-900 px-5 py-2 rounded m-2 cursor-pointer active:scale-95'>Back</button>
    </div>
  )
}

export default Navbar2