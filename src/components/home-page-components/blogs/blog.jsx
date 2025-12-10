import React from 'react'
import blog from "../../../images/blog.png"
import IconWrap from "../../../images/Icon-wrap.png"
const Blog = () => {
  return (
    <div className='w-full px-3'>
      <img src={blog} />
      <div className=' 
      px-4
      pt-2 border-b border-b-[#C7C7D6] border-l border-l-[#C7C7D6] border-r border-r-[#C7C7D6] rounded-b-[10px]'>
              <p>Alec Whitten 17 jan 2022</p>
      <div className='flex items-center justify-between'>
            <p>
                  <h1 className='text-2xl pt-1'>Bill Walsh Leadership <br /> lessons</h1>
            </p>
            <img src={IconWrap}/>
          
      </div>
      <p className='pt-1'>
        Like to know the secrets of transforming a
         2-14 team into 3x super bowl winning Dynasty
      </p>
      <p className='bg-[#E5F4F9] w-fit px-2 py-1 mt-2 rounded-[15px] mb-4' >Article</p>
      </div>
    </div>
  )
}

export default Blog;