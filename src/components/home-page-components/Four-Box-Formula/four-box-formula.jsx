import Formula from './formula';
import gridBoxes from "../../../images/gridboxes.png";
import ideation from "../../../images/ideation-2.svg";
import design from "../../../images/design.png";
import code from "../../../images/code.png";
import innovate from "../../../images/innovate.png";
const FourBoxFormula = () => {
      return (
            <div className='bg-[#0C2654] text-white pt-12 px-5'>
                  <h1 className='text-4xl font-medium '>How We Work - Our Four-Box Formula</h1>
                  <p className='py-7'>A transparent, collaborative process from start to launch.</p>
                  <div
                  className='grid grid-cols-1 md:grid-cols-2  gap-5 pb-15 bg-no-repeat' style={{backgroundImage: `url(${gridBoxes})`}}>
                  <Formula
                  img={ideation}
                  title="Ideation"
                  description="We collaborate closely to brainstorm ideas, create wireframes, and design product concepts that align with your goals and set a strong foundation for success."
                  />
                  <Formula
                  img={design}
                  title="Design"
                  description="Our team crafts intuitive user experiences and interfaces, turning ideas into clear, engaging designs that guide development and delight your users."
                  />
                  <Formula
                  img={code}
                  title="Development"
                  description="Our developers write clean, efficient code to build scalable, secure software, collaborating closely with you to ensure quality and timely delivery."
                  />
                  <Formula
                  img={innovate}
                  title="Innovation"
                  description="We help you launch, scale, and evolve your product continuously, driving growth with smart updates and fresh features that keep you ahead."
                  />
                </div>
            </div>
      )
}

export default FourBoxFormula;