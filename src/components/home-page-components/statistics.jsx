import box from "../../images/boxes.png";
const Statistics = () => {
  return (
    <div className="my-10">
      <h1 className="text-4xl text-center font-semibold">Statistics</h1>
      <div 
      className="pt-5 "
      style={{backgroundImage:`url(${box})`}} >
            <h1 className="text-center">Driven by numbers. Backed by real-world performance.</h1>
            <div className="flex justify-around bg-[#F6F7F8] py-17 my-8 mx-10
             rounded-[15px] ">
                  <div className=" text-center">
                       <h1 className="text-5xl font-bold ">8+</h1>
                       <p>years of innovation</p>
                  </div>
            <div className=" text-center">
                       <h1 className="text-5xl font-bold ">200+</h1>
                       <p>Successful Projects Delivered</p>
                  </div>
                <div className=" text-center">
                       <h1 className="text-5xl font-bold ">25+</h1>
                       <p>Industries Served</p>
                  </div>
                       <div className=" text-center">
                       <h1 className="text-5xl font-bold ">500k+</h1>
                       <p>Development Hours</p>
                  </div>
            </div>
                 
      </div>
    </div>
  )
}

export default Statistics;