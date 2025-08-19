import React, { useState } from 'react'
import UserNavBar from './UserNavBar'
import { Link } from 'react-router-dom'
import { Button, Card, CardContent, CardMedia, Grid, CardActions, Typography } from '@mui/material'
import axios from 'axios'

const Product = () => {
    var[product,setproduct]=useState([])
    axios.get("https://fakestoreapi.com/products")
    .then((res)=>{
        console.log(res.data)
        setproduct(res.data)
    })
    
  return (
    
    <div>
        <UserNavBar/>
        <div><br /><br /><br />
      <Grid container spacing={2}>
      {product.map((val)=>{
          return(
            <Grid item xs={12} sm={6} md={4} >
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={val.image}
        title="Product page"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
            {val.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {val.description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="large">Add to Cart</Button>
        <Button size="small">Learn More</Button>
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