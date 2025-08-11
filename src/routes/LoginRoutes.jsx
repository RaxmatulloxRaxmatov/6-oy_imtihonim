import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Home, Login, Register } from '../pages'
import { Navbar_left } from '../components'


const LoginRoutes = () => {
  return (
    <>
        <Navbar_left/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/register' element={<Register/>}/>
            <Route path='/login' element={<Login/>}/>
        </Routes>
    </>

  )
}

export default LoginRoutes