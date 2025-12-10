import React, { useState } from 'react'
import box from "../../../images/boxes.png";
import ProductDesign from './All-Services/Product-Design';
const ToolsAndTechnologies = () => {
      const [state, setState] = useState("product-design");
      const tabs = [
            { key: "product-design", label: "Product Design" },
            { key: "web-development", label: "Engineering" },
            { key: "data-and-ai", label: "Data and Ai" },
            { key: "erp-and-crp", label: "Erp and Crp" },
      ];
      return (
            <div>
                  <div
                        style={{ backgroundImage: `url("${box}")` }}
                        className="bg-cover bg-white my-20">
                        <h1
                              className='text-4xl text-center pt-5 font-semibold'
                        >Tools & Technologies</h1>
                        <div className='flex justify-center'>
                              <p className='w-[60%] text-center text-[16px] pt-4 '>
                                    Using Cutting Edge tools to build future ready apps. We use modern technologies to deliver top-tier custom software solutions for bussinesses across Austin and beyond
                              </p>
                        </div>

                        <div className="flex justify-center gap-5 py-10">
                              {tabs.map((tab) => (
                                    <button
                                          key={tab.key}
                                          onClick={() => setState(tab.key)}
                                          className={
                                                state === tab.key
                                                      ? "bg-[#0077B4] text-white px-8 py-2 rounded-[10px]"
                                                      : "bg-[#F6F6F6] text-black px-8 py-2 rounded-[10px]"
                                          }
                                    >
                                          {tab.label}
                                    </button>
                              ))}
                        </div>

                  </div>
                  {
                        state === "product-design" && (
                              <div className='pt-5'>
                              <ProductDesign/>
                              </div>
                        )
                  }
            </div>
      )
}

export default ToolsAndTechnologies;