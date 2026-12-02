import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='w-full h-screen bg-black flex'>
      <Card user='Aman' age={20} img='https://images.unsplash.com/photo-1780833563252-b692541f9e8d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMzJ8fHxlbnwwfHx8fHw%3D'/>
      <Card user='Shubh' age={21} img='https://images.unsplash.com/photo-1786276787903-185b1838d267?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNTR8fHxlbnwwfHx8fHw%3D'/>
      <Card user='Shivam' age={22} img='https://plus.unsplash.com/premium_photo-1786020649043-c7086290af11?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMjh8fHxlbnwwfHx8fHw%3D'/>
    </div>
  )
}

export default App