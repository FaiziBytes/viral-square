import React from 'react'

const InputComponent = ({ labelName,register, name, placeholder }) => {
  return (
    <div className="w-full">
      <label htmlFor={name}>{labelName}</label>
      <input
        id={name}
        placeholder={placeholder}
        className="w-full p-2 rounded-[5px] block border-[1.7px] border-[#D0D5DD] outline-none"
        {...register(name, { required: true, maxLength: 20 })}
      />
    </div>
  )
}

export default InputComponent
