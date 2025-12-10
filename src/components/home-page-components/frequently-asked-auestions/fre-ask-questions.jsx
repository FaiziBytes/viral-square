import React from 'react'
import FreAskQuestionCom from './fre-ask-question-com';

const FreAskQuestions = () => {
      return (
            <div
                  className='mt-8 mb-1 bg-[#F6F7F8] hover:bg-[#F3F4F6] hover:cursor-pointer'>
                  <div className='py-15 text-center'>
                        <h1 className='text-4xl font-semibold'>Frequently asked questions</h1>
                        <p className='text-[18px] text-[#7A798A]'>Your go-to answers about our work, process, and support</p>
                  </div>
                  <div className='w-[90%] md:w-[60%] mx-auto border-b-[silver] pb-25'>
                        <FreAskQuestionCom
                              title="What services does your company offer?"
                              answer="We partner with visionary entrepreneurs, ambitious startups, growing mid-size companies, and industry-leading tech enterprises. Our clients range from individuals looking to bring their ideas to life to established businesses seeking innovative solutions for growth."
                        />
                        <FreAskQuestionCom
                              title="Do you work with early-stage startups or MVPs?"
                              answer="Yes, we specialize in helping early-stage startups bring their ideas to life. With our 'Launch Smarter in 100 Days' approach, we create market-validated MVPs with core features, built-in feedback loops, and a polished design, allowing you to attract users and generate revenue quickly."
                        />
                        <FreAskQuestionCom
                              title="How do you manage projects and communication?"
                              answer="We work with an agile and hybrid approach to keep things flexible and on track. With regular standups and full transparency, you’ll always know where your project stands. We offer various communication channels and, while we recommend our own for streamlined updates, we're happy to connect through your preferred methods."
                        />
                        <FreAskQuestionCom
                              title="How does your pricing work?"
                              answer="We offer flexible pricing models to suit your needs: hourly, monthly fixed rates, or budget-friendly fixed pricing for specific projects. For unique requirements, we also provide custom pricing options tailored to your business and project scope."
                        />
                        <FreAskQuestionCom 
                        title="Can I hire a dedicated team or just specific developers?"
                        answer="Yes, we offer both options! You can extend your team by hiring individual developers or a full, dedicated team. Alternatively, we can take full ownership of your project, handling everything from start to finish with a tailored approach."
                        />
                          <FreAskQuestionCom 
                        title="How long does it take to start a project?"
                        answer="The time to start a project varies depending on its complexity and requirements. Typically, we begin with a discovery phase to understand your needs, followed by planning and resource allocation. We strive to start projects promptly while ensuring thorough preparation for successful execution."
                        />
                     
                            <FreAskQuestionCom 
                        title="What happens if a developer leaves mid-project?"
                        answer="We stay closely connected with our developers to ensure full coordination. If a developer leaves, we quickly replace them and keep the project on track. Daily stand-ups ensure the team is always up to date and moving forward smoothly."
                        />
                      
                       
                  </div>
            </div>
      )
}

export default FreAskQuestions;