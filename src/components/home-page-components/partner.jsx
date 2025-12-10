import React from 'react'
import law_matics from "../../images/law_matics.png"
import backparker from "../../images/backpacker.png";
const Partner = () => {
  return (
      <div >
    <div className='grid grid-cols-[1fr_2fr_1fr]'>
     <div className=' border-r-2 border-r-[#EAEAEA] border-b-2 border-b-[#EAEAEA] px-15 py-17'>
       <img src={law_matics} width={"150px"}/>
     </div>
     <div className='border-b-2 border-b-[#EAEAEA] border-r-2 border-r-[#EAEAEA] flex justify-center items-center'>
      <p className='text-xl text-center text-[#7A798A]'>
            Trusted by leading brands worldwide a showcase <br /> of our partners
      </p>
     </div>
       <div className=' border-r-2 border-r-[#EAEAEA] border-b-2 border-b-[#EAEAEA] px-15 py-17'>
       <img src={backparker} width={"150px"}/>
     </div>
    </div>
    <div>
      
    </div>
    </div>
  )
}

export default Partner;