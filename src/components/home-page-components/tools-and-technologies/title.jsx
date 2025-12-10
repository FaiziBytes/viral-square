import React from 'react'
import rightArrow from "../../../images/Right Arrow.png";

const Title = ({img, title, description,onClick,color,hidden,fontWeight}) => {
  return (
    <div 
    style={{
     
      color:`${color}`
    }}
    className='flex hover:cursor-pointer'>
      <div>
            <div onClick={onClick}>
                 <div className='flex items-center gap-4'>
                    <img src={img}/>
                   <h1 
                   style={{
                        fontWeight: fontWeight
                   }}
                   className=''>{title}</h1>
                   <img 
                   style={{
                        display:`${hidden}`
                   }}
                   src={rightArrow} />
                 </div>
                  <p className='px-9 text-[15px] pt-1'>{description}</p>
            </div>

      </div>
    </div>
  )
}

export default Title;