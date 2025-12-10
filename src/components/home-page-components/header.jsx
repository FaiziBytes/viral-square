import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMenu } from "react-icons/io5";
const Header = () => {
      const logo = "https://viralsquare.org/svg/logo.svg";
      const headerItems = ["Services", "Industries", "Blog", "Case Studies", "About Us", "Career"];
      return (
            <div className='pl-10 pr-4 py-5 flex justify-between 
            items-center border-b border-b-[#C7C7D6] shadow-md'>
                  <div className="flex gap-7 items-center">
                        <img className='border-r' src={logo} alt="Viral Square Logo" />
                        <div className="hidden lg:flex items-center gap-5">
                              {
                                    headerItems.map((item, index) => {
                                          return <div 
                                          key={index}
                                          className="flex">
                                                <h1 className="text-[18px]">{item}</h1>
                                                {index < 2 && <MdOutlineKeyboardArrowDown className="mt-0.5 text-xl" />}
                                          </div>
                                    })
                              }
                        </div>
                  </div>
                  <button className="bg-[#1E4485] hover:bg-[#617CA9] hover:cursor-pointer
                  text-white px-5 py-2 rounded-[5px] hidden lg:block">Contact Us</button>
                  <IoMenu className="block lg:hidden text-3xl"/>
                  
            </div>
      )
}

export default Header;