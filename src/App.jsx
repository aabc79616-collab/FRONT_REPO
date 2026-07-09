import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AdminSide from './AdminSide'


function App() {
  return (
         <BrowserRouter>
           <Routes>
                <Route  path='/'  element= {<Login/>} />
                <Route  path='/AdminSide'  element= {<AdminSide/>} />
           </Routes>
         </BrowserRouter>
  )
}
export default App
