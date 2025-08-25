import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Product from './components/Product'
import Profile from './components/Profile'
import Cart from './components/Cart'
import Payment from './components/Payment'
import SignUp from './components/SignUp'
import Admin from './components/Admin'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/product' element={<Product />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='/payment' element={<Payment/>} />
      <Route path='/profile' element={<Profile />} />
      <Route path='/admin' element={<Admin />} />
      <Route path='/signup' element={<SignUp />} />
      
      
    </Routes>
      
    </>
  )
}

export default App
