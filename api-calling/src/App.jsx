import axios from 'axios'
import React, { useState } from 'react'

const App = () => {

  // method 1 => Fetch
  // async function getData(){

  // const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')

  //   const data = await response.json()

  //   console.log(data);
  
  //   console.log(response);
    
  // }

  // method 2 - Axios

  const [data, setData] = useState([])

  const getData = async () => {

    const response = await axios.get('https://picsum.photos/v2/list')

    console.log(response);

    setData(response.data)
    
  }


  return (
    <div className='w-full h-screen bg-black p-5'>
      <button onClick={getData} className='text-3xl bg-blue-200 font-bold active:scale-95 text-black px-5 py-3 rounded'>Get Data</button>
      <div>
        {data.map(function(elem,idx){

          return <h3 className='text-white'>hello {elem.author} {idx}</h3>
        })}
      </div>
    </div>
  )
}

export default App