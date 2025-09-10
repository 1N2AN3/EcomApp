import React, { useState } from 'react'
import UserNavBar from './UserNavBar'
import axios from 'axios'
import { Button, Card, CardContent, CardMedia, Grid, CardActions, Typography } from '@mui/material'


const Product = () => {
  var[product,setproduct]=useState([])
    axios.get("http://localhost:3005/view/product")
    .then((res)=>{
        console.log(res.data)
        setproduct(res.data)
    })

    const[enter,setEnter]=useState({productname:"",description:"",price:"",image:""})

        const inputhandler=(e)=>{
        setEnter({...enter,[e.target.name]:e.target.value})
        console.log(enter)
        }
          const addHandler=()=>{
        axios.post("http://localhost:3005/add/cart",enter)
        .then((res)=>{
          console.log(enter)
          console.log(res.data)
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
            
            <Grid key={val._id}  >
        <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        sx={{ height: 300 }}
        image={val.image}
        name='image'
        value={enter.image}
        onChange={inputhandler}
        title="Product page"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div" name='productname' value={enter.productname}
        onChange={inputhandler}>
            {val.productname}
            
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}name='description' value={enter.description} onChange={inputhandler}>
         {val.description}
        </Typography><br/>
        <Typography sx={{color:'red',fontWeight:600}} name='price' value={enter.price} onChange={inputhandler}>
          PRICE : ₹ {val.price}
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