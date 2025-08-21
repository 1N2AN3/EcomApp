import React, { useState } from 'react'
import UserNavBar from './UserNavBar'
import { Link } from 'react-router-dom'
import { Button, Card, CardContent, CardMedia, Grid, CardActions, Typography } from '@mui/material'
import axios from 'axios'

const Product = () => {
    var[product,setproduct]=useState([])
    axios.get("http://localhost:3005/viewpd")
    .then((res)=>{
        console.log(res.data)
        setproduct(res.data)
    })

       

    const addHandler=()=>{
        axios.post("http://localhost:3005/add/cart",product)
        .then((res)=>{
            alert("Added to cart ")
        })
    
    }
    
  return (
    
    <div>
        <UserNavBar/>
        <div><br /><br /><br />
      <Grid container spacing={2}>
      {product.map((val)=>{
          return(
            
            <Grid key={val.id} item xs={12} sm={6} md={4} >
        <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        sx={{ height: 300 }}
        image={val.Image}
        title="Product page"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
            {val.Productname}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {val.Description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="large" onClick={addHandler} >Add to Cart</Button>
      </CardActions>
    </Card>
    </Grid>
    
        )
      })}
      </Grid>
    </div>
        
    </div>
  )
}

export default Product