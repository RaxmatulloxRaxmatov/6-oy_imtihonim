import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { DashboardHome, Tables } from '../modules'
import { Login, Register } from '../pages'
import { DashboardIcon, Logo, ProfileIcon, SignInIcon, SignUpIcon } from '../assets/icons'
import { Navbar_left } from '../components'

const DashboardRoute = () => {
  const location = useLocation()
  const hideTopDiv = location.pathname === '/' || location.pathname === '/accounts'|| location.pathname === '/billing'|| location.pathname === '/rtl'|| location.pathname === '/tables'
  return (
    <>
      {!hideTopDiv && (
        <Navbar_left/>
      )}
      <Routes>
        <Route path='/' element={<DashboardHome />} />
        <Route path='/billing' element={<DashboardHome />} />
        <Route path='/rtl' element={<DashboardHome />} />
        <Route path='/accounts' element={<DashboardHome />} />
        <Route path='/tables' element={<Tables />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </>
  )
}

export default DashboardRoute