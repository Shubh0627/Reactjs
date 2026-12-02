import React from 'react'

const Card = (props) => {
  return (
    <div className=''>
        <div className='h-[360px] w-[350px] bg-zinc-900 border-1 text-white inline-block m-[20px] rounded-2xl'>
            <div className=''>
                <img className='w-[130px] h-[130px] rounded-full mt-[30px] ml-[110px]' src={props.img} alt="" />
            </div>
            <h2 className='text-4xl font-bold text-center'>{props.user}, {props.age}</h2>
            <p className='text-center px-[40px] pt-[20px]'>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
            <button className='ml-[120px] text-black rounded-[5px] px-[10px] py-[5px] mt-[20px] bg-white'>View Profile</button>
        </div>
    </div>
  )
}

export default Card