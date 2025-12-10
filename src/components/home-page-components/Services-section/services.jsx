import React from 'react'
import box from "../../../images/boxes.png"
import ServiceDescription from './service-description';
import Service from './service';
const Services = () => {
  return (
    <div>
      <h1 className='text-4xl text-center font-bold'>Services</h1>
      <div style={{backgroundImage:`url("${box}")`}} className='mt-4  bg-no-repeat' >
            <p className='text-center '>Smart solutions tailored for growth and long-term scale.</p>
          <div className='grid grid-cols-[1fr_2fr] px-4 gap-20 mt-10'>
            <div>
                  <ServiceDescription/>
            </div>
            <div className='grid grid-cols-2 gap-5'>
                  <Service/>
                    <Service/>
            </div>
          </div>
      </div>
    </div>
  )
}

export default Services;