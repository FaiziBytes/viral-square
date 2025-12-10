import React from 'react'
import CompatitiveImg from "../../../images/competitive-analysis.png"
const Service = () => {
  return (
    <div className='w-full bg-[#FFFFFF] hover:bg-[#F3F4F6] px-6 border rounded-[10px] py-5'>
      <img src={CompatitiveImg} />
      <h1 className='mt-2 text-[17px] font-medium'>Product Discovery Workshop</h1>
      <p className='text-[#7A798A] pt-2'>
            Optimize the way you recover, train, and sleep with daily 
            reporting on mobile and desktop apps.Start training smarter, not harder.
      </p>
    </div>
  )
}

export default Service;