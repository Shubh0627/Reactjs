import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) => {
  return (
    <div className='h-[355px] w-[300px] m-[20px] inline-block bg-white rounded-4xl'>
        <div>
          <div className='flex justify-between p-[30px]'>
            <div className='logo h-[50px] w-[50px] border-[1px] overflow-hidden text-gray-300 rounded-full'>
              <img src={props.brandLogo} alt="" />
            </div>
            <div className='text-xs flex text-gray-400 border-1 px-[7px] py-[2px] mb-[29px] rounded-[5px] gap-[2px]'>Save < Bookmark size={16} /></div>
          </div>    
          <div className='flex gap-[3px] ml-[30px] mb-[-10px]'>
            <h3 className='text-[17px] font-medium text-black'>{props.company}</h3>
            <h5 className='text-xs py-[8px] text-gray-400'>{props.datePosted}</h5>
          </div>
          <h2 className='text-xl font-medium px-[30px]'>{props.post}</h2>
          <div className='flex gap-[10px] ml-[30px] mt-[8px]'>
            <h4 className='bg-gray-200 py-[2px] px-[8px] font-medium text-xs rounded-[3px]'>{props.tag1}</h4>
            <h4 className='bg-gray-200 py-[2px] px-[8px] font-medium text-xs rounded-[3px]'>{props.tag2}</h4>
          </div>
          <div className='line ml-[30px] border-t h-[2px] w-[237px] mt-[80px] text-gray-300 text-black'></div>
          <div className='flex mt-[10px] gap-[10px] justify-around'>
            <div>
              <h2 className='font-semibold'>{props.pay}</h2>
              <h4 className='text-gray-400 text-xs'>{props.location}</h4>
            </div>
            <button className='bg-black m-[5px] px-[15px] text-xs rounded-[5px] text-white'>Apply Now</button>
          </div>
        </div>
    </div>
  )
}

export default Card