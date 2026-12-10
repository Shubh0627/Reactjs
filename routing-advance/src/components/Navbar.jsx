import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div className='flex p-10 bg-emerald-900 text-black justify-between '>
        <h1 className='text-4xl font-bold'>Sheryians</h1>
        <div className='text-2xl font-bold flex gap-4'>
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='/contact'>Contact</Link>
            <Link to='/courses'>Courses</Link>
        </div>
    </div>
  )
}

export default Navbar