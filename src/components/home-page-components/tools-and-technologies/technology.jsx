import React from 'react'
import miro from "../../../images/miro.png";
const Technology = ({image,name}) => {
  return (
    <div className='border rounded-[7px] pl-3 py-3 '>
      <img src={image} alt={name} />
      <h1 className='pt-3'>{name}</h1>
    </div>
  )
}

export default Technology;