import ArrowLeft from "../../images/ArrowLeft.png"
import about from "../../images/about_us_main-BZnBuVDP.png"
const Partnership = () => {
  return (
    <div className='grid grid-cols-2 gap-10 px-10 place-items-center my-15'>
      <div>
            <h1 className='text-4xl font-medium leading-[55px]'>More Than Code — We Build Partnerships</h1>
            <p className='text-[#667085] text-[20px] font-normal pt-10'>
                  At ViralSquare, we’re not just developers — we’re partners in your 
                  growth. We collaborate closely with clients to build smart, scalable
                  software solutions that drive business success. By understanding your
                  goals and applying our tech expertise, we turn complex ideas into clean,
                  functional products.
            </p>
            <button className='bg-[#1E4485] flex gap-1 items-center mt-5 text-white px-3 py-2 rounded-[5px]'>Let's Build something together<span className="inline"><img width={"10px"} src={ArrowLeft} alt="Arrow Left" /> </span></button>
      </div>
      <div>
            <img src={about} alt="About Us" />
      </div>
    </div>
  )
}

export default Partnership;