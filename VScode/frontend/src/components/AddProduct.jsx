import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'
import AdminNvBr from './AdminNvBr'
import Product from './Product'
import axios from 'axios'

const AddProduct = () => {
  const[product,setProduct]=useState({Productname:"",Description:"",Price:"",Image:""})
  const inputHandler=(e)=>{
      setProduct({...product,[e.target.name]:e.target.value})
      console.log(product)
  }
  const addHandler=()=>{
    axios.post("http://localhost:3005/addpd")
    .then((res)=>{
      alert(res.data.message)
      console.log(res.data.message)
    })
    .catch((err)=>{
      console.log("SignUp Error : ",err)
      alert(err.message)
    })

  }
  return (
    <div>
        <div>
        <AdminNvBr/><br/><br/><br/>
        </div>
        <label>ADD NEW PRODUCT</label><br/>
        
        <TextField
        variant='outlined'
        name='Productname'
        label='Product Name'
        onChange={inputHandler}
        value={product.Productname}
        />
        <br/><br/>
        <TextField
        variant='outlined'
        name='Description'
        label='Description'
        value={product.Description}
        onChange={inputHandler}
        />
        <br/>
        <br/>
        <TextField
        variant='outlined'
        label='Price'
        name='Price'
        value={product.Price}
        onChange={inputHandler}
        />
        <br/>
        <br/>
        <TextField
        variant='outlined'
        name='Image'
        label='Image Link'
        value={product.Image}
        onChange={inputHandler}
        />
        <br/>
        <br/>
        <Button variant='contained' color='warning' onClick={addHandler}>ADD</Button>
    </div>
  )
}

export default AddProduct