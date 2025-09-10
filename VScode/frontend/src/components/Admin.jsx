import React, { useState } from 'react'
import './Admin.css'
import { Link } from 'react-router-dom'
import { Button, Card, CardContent, CardMedia, Grid, CardActions, Typography } from '@mui/material'
import axios from 'axios'
import AdminNvBr from './AdminNvBr'



const Admin = () => {
    var[product,setproduct]=useState([])
        axios.get("http://localhost:3005/view/product")
        .then((res)=>{
            console.log(res.data)
            setproduct(res.data)
        })
    
        const delValue=(id)=>{
        axios.delete("http://localhost:3005/remove/product/"+ id)
        .then((res)=>{
            alert(res.data)
            window.location.reload()
        })
    }
  return (
    <div>
        <AdminNvBr/>
        <div className='product'><br /><br /><br />
        <div className="products-items">
          <div className="product-titles">
            <p>Image</p>
            <p>Product Name</p>
            <p>Description</p>
            <p>Price</p>
            <p>Remove</p>
          </div>
          <br/>
          <hr />
          {product.map((val)=>{
                    return(
                      <div>
                      <div key={val._id}  className='product-titles product-items'>
                         <img src={val.image} alt=''/>
                         <p>{val.productname}</p>
                         <p>{val.description}</p>
                         <p>{val.price}</p>
                         <p className='cross'onClick={()=>{delValue(val._id)}}>X</p> 
                      </div>
                      <hr />
                      </div>
                      )
                    })}
        </div>    
    </div>
        
    </div>
  )
}

export default Admin