import React from 'react'

const Modal = ({children, show, setShow}) => {
  return (
    <div onClick={(e) => e.target.id === "wrapper" ? setShow(false) : setShow(true) } id='wrapper' className={`fixed flex items-center justify-center backdrop-blur-[50px] top-0 bottom-0 duration-100 left-0 right-0 ${show ? "" : "scale-0"}`}>
        <div className='p-5 rounded-[20px] bg-white'>{children}</div>
    </div>
  )
}

export default Modal