import React from 'react'

const Button = ({ children, classList }) => {
  return (
    <div>
      <button className={`${classList} bg-[#0075ff]  backdrop-blur-[120px] px-[7px] py-0 rounded-xl font-bold text-[9px] leading-[150%] text-center text-white`}>
        {children}
      </button>
    </div>
  )
}

export default Button