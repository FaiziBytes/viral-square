import React from 'react'
import Blog from './blog'

const BlogSection = () => {
  return (
    <div>
      <div className='px-4 flex justify-between items-center py-15'>
        <div >
         <h1 className='text-4xl font-medium'>  Blogs</h1>
         <p className='mt-3 text-[18px]'>Insights, tips, and trends from the tech frontlines.</p>
        </div>
        <button className='bg-[#1E4485] text-white p-2 rounded-[5px]'>
          View All Blogs
        </button>
      </div>
    <div className='grid grid-cols-3'>
      <Blog/>
      <Blog/>
      <Blog/>
    </div>
    </div>
  )
}

export default BlogSection
