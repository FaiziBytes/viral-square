import box from "../../../images/boxes.png"
import Model from './model';
import team from "../../../images/teamsvg.svg";
const EngagementModel = () => {
  return (
    <div>
      <div 
        style={{ backgroundImage: `url(${box})` }}
        className='bg-no-repeat bg-center bg-cover py-15 my-15'
        >
      <h1 className='text-4xl font-bold text-center'>Engagement Models</h1>
      <p className='text-center pt-4 text-[18px]'> Flexible working models that scale with your goals</p>
      </div>
      <div className="grid gap-5 grid-cols-3 py-5 px-4">
            <Model
            title="Team Extension"
             icon={team}
             description="Extend your development team with dedicated experts from an Austin-based custom software company who work fully in sync with your goals."
            />
               <Model
            title="Fixed Budgeting "
             icon={team}
             description="Stay on top of your budget with a fixed-cost model that delivers clarity, control, and no surprise expenses, just results."
            />
            <Model
            title="Offshore Development Partner "
             icon={team}
             description="Vital Square becomes your dedicated offshore development partner for long-term product growth, helping you scale efficiently and cost-effectively."
            />
      </div>
    </div>
  )
}

export default EngagementModel;