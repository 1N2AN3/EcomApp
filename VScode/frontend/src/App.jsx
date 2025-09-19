import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Product from './components/Product'
import Profile from './components/Profile'
import Cart from './components/Cart'
import Payment from './components/Payment'
import SignUp from './components/SignUp'
import Admin from './components/Admin'
import AddProduct from './components/AddProduct'
import UserNavBar from './components/UserNavBar'
import UpdateProduct from './components/UpdateProduct'
import Orders from './components/Orders'
import Orderadmin from './components/Orderadmin'



function App() {
      
  return (
    <><br /><br /><br />
    <Routes>
      <Route path='/login' element={<Login />} />
      <Route path='/' element={<Product />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='/payment' element={<Payment/>} />
      <Route path='/profile' element={<Profile />} />
      <Route path='/admin' element={<Admin />} />
      <Route path='/signup' element={<SignUp />} />
      <Route path='/admin/addnewproduct' element={<AddProduct />} />
      <Route path='/admin/updateproduct' element={<UpdateProduct />} />
      <Route path='/orders' element={<Orders />} />
      <Route path='/ordersadmin' element={<Orderadmin />} />
    </Routes>
      
    </>
  )
}

export default App
