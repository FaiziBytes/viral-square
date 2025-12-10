import { useForm } from "react-hook-form"
import InputComponent from "./inputComponent"
import { TiAttachment } from "react-icons/ti";
import phonesvg from "../../../images/phone.svg.png";
import Step3 from "../../../images/step-3.png"
import Step4 from "../../../images/step-4.png"
import kickoff from "../../../images/kickoff.png"
const GetStarted = () => {
      const { register, handleSubmit } = useForm()
      const onSubmit = (data) => console.log(data)

      return (
            <div className='block md:flex py-15 px-8 '>
                  <div className='w-[486px]'>
                        <h1 className="text-3xl font-semibold mb-5">Get Started with Us</h1>
                      
                        <div className="relative pl-10 ">
                              {/* Vertical dotted line */}
                              <div className="absolute top-0 left-4 h-full border-l-2 border-dotted border-gray-300"></div>

                              {/* Step 1 */}
                              <div className="relative mb-5">
                                    <div className="absolute -left-10 top-0 text-white w-9 h-9 flex items-center justify-center rounded-full">
                                      <img src={phonesvg} />
                                    </div>
                                  <div>
                                   <div className="bg-[#E5F4F9] w-fit px-5 py-1 rounded-[15px]">
                                     STEP 1
                                   </div>
                                      <h3 className="pt-2 font-bold text-lg">Free consultation</h3>
                                    <p className="text-gray-500">
                                          Begin by discussing your project with our experts to explore potential solutions and define the path forward.
                                    </p>
                                  </div>
                              </div>

                              {/* Step 2 */}
                              <div className="relative mb-5">
                                    <div className="absolute -left-9 top-0 text-white w-9 h-9 flex items-center justify-center rounded-full">
                                          <img src={Step3} alt="" />
                                    </div>
                                   <div>
                                   <div className="bg-[#E5F4F9] w-fit px-4 py-1 rounded-[15px]">
                                     STEP 2
                                   </div>
                                     <h3 className="pt-2 font-bold text-lg">Discovery call</h3>
                                    <p className="text-gray-500">
                                          Discuss your project with experts and explore potential solutions.
                                    </p>
                                   </div>
                              </div>

                                      <div className="relative mb-5">
                                    <div className="absolute -left-9 top-0 text-white w-9 h-9 flex items-center justify-center rounded-full">
                                          <img src={Step4} alt="" />
                                    </div>
                                   <div>
                                   <div className="bg-[#E5F4F9] w-fit px-4 py-1 rounded-[15px]">
                                     STEP 4
                                   </div>
                                     <h3 className="pt-2 font-bold text-lg">Discovery call</h3>
                                    <p className="text-gray-500">
                                          Discuss your project with experts and explore potential solutions.
                                    </p>
                                   </div>
                              </div>

                                <div className="relative mb-5">
                                    <div className="absolute -left-9 top-0  text-white w-9 h-9 flex items-center justify-center rounded-full">
                                          <img src={kickoff} alt="" />
                                    </div>
                                   <div>
                                   <div className="bg-[#E5F4F9] w-fit px-4 py-1 rounded-[15px]">
                                     STEP 2
                                   </div>
                                     <h3 className="pt-2 font-bold text-lg">Discovery call</h3>
                                    <p className="text-gray-500">
                                          Discuss your project with experts and explore potential solutions.
                                    </p>
                                   </div>
                              </div>
                        </div>

                  </div>

                  <div className='w-[98%] md:w-[738px] rounded-[10px] px-7 py-8 shadow-md'>
                        <form onSubmit={handleSubmit(onSubmit)}>
                              <div className="block md:flex gap-5 pb-5">
                                    <InputComponent
                                          labelName="Name"
                                          register={register}
                                          name="Name"
                                          placeholder="Your Full Name"
                                    />
                                    <InputComponent
                                          labelName="Company"
                                          register={register}
                                          name="Company"
                                          placeholder="Your Company Name"
                                    />
                              </div>
                              <div className="flex flex-col md:flex-row gap-3 md:gap-5 pb-3 md:pb-5">
                                    <InputComponent
                                          register={register}
                                          labelName="Email"
                                          name="Email"
                                          placeholder="Your Email Address"
                                    />
                                    <InputComponent
                                          register={register}
                                          labelName="Phone Number"
                                          name="Phone Number"
                                          placeholder="+923094414138"
                                    />
                              </div>
                              <textarea
                                    className="mt-2 w-full p-3 rounded-[5px] block border-[1.7px] border-[#D0D5DD]  outline-none"
                                    name="Message" id="message"
                                    rows={5}
                                    placeholder="Tell us about your project"></textarea>
                              <div className="flex items-center ">
                                    <div className="bg-[#E8ECF3] px-2 py-2 mt-1 rounded-[5px]">
                                          <TiAttachment className="text-2xl" />
                                    </div>

                                    <label
                                          htmlFor="fileUpload"
                                          className=" px-4 py-2 rounded cursor-pointer"
                                    >
                                          Attachment
                                    </label>

                                    <input
                                          type="file"
                                          id="fileUpload"
                                          className="hidden"
                                    />
                              </div>
                              <div className="flex items-center gap-2 my-4">
                                    <input type="checkbox" name="NDA" id="NDA" />
                                    <p>Send me NDA </p>
                              </div>
                              <div className="flex items-center gap-2 my-4">
                                    <input className="mb-4" type="checkbox" name="terms" id="terms" />
                                    <p className="leading-5">
                                          I agree with the collection & processing of my personal data in the Privacy Policy and Terms & Conditions. </p>
                              </div>
                              <button className="bg-[#1E4485] px-3 py-2 text-white rounded-[5px]" type="submit">Request Free Estimate</button>
                        </form>
                  </div>
            </div>
      )
}

export default GetStarted;