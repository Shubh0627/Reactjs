import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Contact = () => {
  return (
    <div className='text-3xl text-white font-bold'>
      <div className='text-white'>
        <Link to='/contact/men'>Men</Link>
      </div>
      <Outlet/>
    </div>
  )
}

export default Contact