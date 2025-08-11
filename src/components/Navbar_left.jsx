import React from 'react'
import { DashboardIcon, Logo, ProfileIcon, SignInIcon, SignUpIcon } from '../assets/icons'
import Button from './Button'

const Navbar_left = () => {
  return (
    <div className='flex justify-center'>
    <div className='absolute text-white p-[23px] top-[24px] z-1 bg-transparent flex justify-between items-center glass-effect rounded-[20px] w-[750px] h-[55px]'>
        <Logo/>
        <div className='flex gap-[29px]'>
          <p className='flex gap-[4px] font-bold text-[9px] leading-[150%] text-center text-white'><DashboardIcon/>DASHBOARD</p>
          <p className='flex gap-[4px] font-bold text-[9px] leading-[150%] text-center text-white'><ProfileIcon/>PROFILE</p>
          <p className='flex gap-[4px] font-bold text-[9px] leading-[150%] text-center text-white'><SignUpIcon/>SIGN UP</p>
          <p className='flex gap-[4px] font-bold text-[9px] leading-[150%] text-center text-white'><SignInIcon/>SIGN IN</p>
        </div>
        <Button classList={'w-[150px] h-[34px]'}>Free Download</Button>
    </div>
  </div>
  )
}

export default Navbar_left