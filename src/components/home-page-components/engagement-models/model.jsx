import React from 'react'
import arrowUp from "../../../images/arrow-up-right.png";

const Model = ({title,description,icon}) => {
      return (
            <div className='w-full'>
                  <div className='border border-[#C7C7D6] p-4 rounded-[7px]'>
                         <img className='ml-[40%] -mt-11 ' src={icon} alt="icon" />
                        <h1 className='text-center py-4 text-xl'>{title}</h1>
                        <p className='text-center text-[15px]'>
                          {description}
                        </p>
                       <div>
                       
                        <div className='flex justify-center pt-4'>
                               <p>Read</p>
                               <img src={arrowUp} alt="arrow up right" />
                        </div>
                       </div>
                  </div>
            </div>
      )
}

export default Model;