import React from 'react'
import featuredIcon from "../../../images/Featured-icon.png";
const ServiceDescription = () => {
  return (
    <div className='flex'>
      {/* line */}
      <div className='flex items-start gap-3 border-l-2'>
            <img width={"50px"} src={featuredIcon} />
            <div>
                  <h1>Advisory</h1>
                  <p>expert product advisors helping you validate ideas uncover opportunities, and craft strategies 
                        designed for long term success
                  </p>
            </div>
      </div>
    </div>
  )
}

export default ServiceDescription;