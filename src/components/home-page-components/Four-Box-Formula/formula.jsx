import ideation from "../../../images/ideation-2.svg";
const Formula = ({img, title, description}) => {
      return (
            <div className="bg-[#3E5377] w-full px-7 py-5 rounded-[10px]">
                  <img src={img} alt={title} />
                  <h1 className="font-medium text-xl sm:text-2xl pt-2">{title}</h1>
                  <p className="text-[#D8DCE4] pt-1 md:text-[16px] text-[15px] font-normal">{description}</p>
            </div>
      )
}

export default Formula;