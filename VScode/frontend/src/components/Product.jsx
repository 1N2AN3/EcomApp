import React, { useState } from 'react'
import UserNavBar from './UserNavBar'
import axios from 'axios'
import { Button, Card, CardContent, CardMedia, Grid, CardActions, Typography } from '@mui/material'
import { red } from '@mui/material/colors'

const Product = () => {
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
          const addHandler=()=>{
        axios.post("http://localhost:3005/add/cart",enter)
        .then((res)=>{
          console.log(res.data)
        setEnter(res.data)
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
        image={val.Image}
         value={enter.Image2}
        onChange={inputhandler}
        title="Product page"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div" value={enter.Productname2}
        onChange={inputhandler}>
            {val.Productname}
            
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {val.Description}
        </Typography><br/>
        <Typography sx={{color:'red',fontWeight:600}}>
          PRICE : ₹ {val.Price}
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