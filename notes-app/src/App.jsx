import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()
    
    const copyTask = [...task]

    copyTask.push({title, details})

    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx) =>{
    const copyTask = [...task];

    copyTask.splice(idx,1)
    setTask(copyTask)

  }

  return (
    <div className='lg:flex h-screen bg-black text-white '>
        <form className='lg:w-1/2 flex flex-col p-10' onSubmit={(e)=>{
          submitHandler(e)
        }} action="">
        <h2 className='text-4xl font-bold'>Add Notes</h2>
          <input value={title} onChange={(e)=>{
            setTitle(e.target.value)
          }} type="text" className='mt-[20px] w-full rounded border-2 border-white text-xl px-5 py-2 outline-none' placeholder='Enter Notes Heading' />
          <textarea value={details} className='mt-[10px] rounded border-2 flex flex-row items-start border-white text-xl px-[17px] h-32 outline-none' onChange={(e)=>{
            setDetails(e.target.value)
          }} name="" placeholder='Write Details here' id=""></textarea>
          <button className='w-full mt-[10px] px-[3px] py-[3px] rounded active:scale-95 font-medium bg-white text-black outline-none'>Add Note</button>
        </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h2 className='font-bold text-4xl'>Recent Notes</h2>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto h-[90%]'>
          {task.map(function(elem, idx){

            return <div key={idx} className='flex justify-between flex-col items-start relative bg-white text-black pb-4 py-9 px-4 rounded-xl h-52 w-40'>
              <div>
                <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='mt-3 leading-tight text-xs font-semibold text-gray-800'>{elem.details}</p>
              </div>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App