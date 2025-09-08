import React, { useState } from 'react'
import UserNavBar from './UserNavBar'
import { Link } from 'react-router-dom'
import { Button, Card, CardContent, CardMedia, Grid, CardActions, Typography } from '@mui/material'
import axios from 'axios'
import AdminNvBr from './AdminNvBr'


const Admin = () => {
    var[product,setproduct]=useState([])
        axios.get("http://localhost:3005/viewpd")
        .then((res)=>{
            console.log(res.data)
            setproduct(res.data)
        })
    
            const[enter,setEnter]=useState({Productname2:"",Description2:"",Price2:"",Image2:""})
            const inputhandler=(e)=>{
            setEnter({...enter,[e.target.name]:e.target.value})
            console.log(enter)
        }
  return (
    <div>
        <AdminNvBr/>
        <div><br /><br /><br />
      <Grid container spacing={2}>
      {product.map((val)=>{
          return(
            
            <Grid key={val.id} item xs={12} sm={6} md={4} >
        <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        sx={{ height: 300 }}
        image={val.Image}
         value={enter.Image2}
        onChange={inputhandler}
        title="Product page"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div"
        value={enter.Productname2}
        onChange={inputhandler}>
            {val.Productname}
            
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {val.Description}
        </Typography>
      </CardContent>
      
    </Card>
    </Grid>
    
        )
      })}
      </Grid>
    </div>
        
    </div>
  )
}

export default Admin