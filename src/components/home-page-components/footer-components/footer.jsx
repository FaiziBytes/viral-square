import { FaLinkedin } from "react-icons/fa";
import { FooterData } from "./footer-data";
import FooterColumn from "./footer-column";
const Footer = () => {
      const logo = "https://viralsquare.org/svg/footerlogo.svg"
      return (
            <div className="bg-[rgb(30,68,133)]">
                  <div className='px-8 pt-13 pb-5 text-white flex flex-col lg:flex-row gap-20 items-start'>

                        {/* LEFT */}
                        <div className="w-full lg:w-[23%] flex flex-col gap-6">
                              <img src={logo} className="w-[150px]" />
                              <p className="leading-5">
                                    Empowering Your Projects, Enhancing Your Success, Every Step of the Way.
                              </p>
                              <FaLinkedin className="text-2xl" />
                              <div>
                                    <h1>Join our newsletter</h1>
                                    <p>We'll send you a nice letter once per week. No spam.</p>
                              </div>

                              <div className="flex gap-2 relative">
                                    <input type="text" placeholder="Enter your email"
                                          className="rounded-[10px] text-black bg-white p-2" />
                                    <button className="absolute left-45   bg-blue-500 text-white p-2 rounded-[10px]">
                                          Subscribe
                                    </button>
                              </div>
                        </div>

                        {/* RIGHT */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 items-start w-full lg:w-[77%]">
                              {FooterData.map((column, index) => (
                                    <FooterColumn key={index} title={column.title} links={column.links} />
                              ))}
                        </div>
                  </div>
                  <hr className="mx-8 text-white" />

                  <div className="px-8 py-7 flex flex-col md:flex-row md:justify-center text-white gap-6 md:gap-0">
                        <div className="w-full md:w-[45%] text-center text-[18px] flex flex-col gap-2">
                              <h1 className="font-semibold">Austin Us</h1>
                              <p>5900 Balcones Drive #14586, Austin, TX, 78731</p>
                              <p>business@viralsquare.org</p>
                              <p>+1 (512) 325 7550</p>
                        </div>

                        {/* Horizontal divider for mobile, vertical for desktop */}
                        <div className="h-px w-full bg-white md:h-auto md:w-px md:mx-8 md:self-stretch"></div>

                        <div className="w-full md:w-[45%] text-center text-[18px] gap-2 flex flex-col">
                              <h1 className="font-semibold">Austin Us</h1>
                              <p>5900 Balcones Drive #14586, Austin, TX, 78731</p>
                              <p>business@viralsquare.org</p>
                              <p>+1 (512) 325 7550</p>
                        </div>
                  </div>
                  <hr className="mx-8 text-white" />
                  <div className="px-8 flex flex-col items-center lg:flex-row lg:justify-between pt-6 pb-2
                   text-white gap-4">
                        <div className="flex gap-2">
                              <div className="flex">
                                    <p className="bg-[#00E23D] px-2 text-white">DMCA</p>
                                    <p className="bg-[#1e1616] px-2 text-white">Protected</p>
                              </div>
                              <p className="hidden lg:block"> © 2025 Viral Square. All rights reserved.</p>
                        </div>
                        <div className="flex gap-10">
                        <p>Privacy policy</p>
                        <p>Terms and conditions</p>
                        </div>
                  </div>
            </div>
      )
}

export default Footer;