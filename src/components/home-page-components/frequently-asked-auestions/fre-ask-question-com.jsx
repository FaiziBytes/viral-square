import { CiCirclePlus, CiCircleMinus } from "react-icons/ci";
import React from 'react'

const FreAskQuestionCom = ({title,answer}) => {
  const [display, setDisplay] = React.useState(false); // use boolean instead of "none"/"block"

  return (
    <div
      onClick={() => setDisplay(!display)} // toggle boolean
      className="cursor-pointer border-b border-silver"
    >
      {/* Question */}
      <div className="flex py-5  items-center justify-between">
        <p className="text-[20px]">{title}</p>
        {display ? (
          <CiCircleMinus className="text-2xl" />
        ) : (
          <CiCirclePlus className="text-2xl" />
        )}
      </div>

      {/* Answer */}
      {display && (
        <p className="text-[17px] pb-5 text-[#343444]">
          {answer}
        </p>
      )}
    </div>
  );
};

export default FreAskQuestionCom;