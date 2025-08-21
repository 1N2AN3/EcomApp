import React, { useState } from 'react'
import UserNavBar from './UserNavBar'
import axios from 'axios'
import { Button, Card, CardActions, CardContent, CardMedia, Grid, Typography } from '@mui/material'
import Product from './Product'

const Cart = () => {
   var[cartpd,setcartpd]=useState([])
      axios.get("http://localhost:3005/view/cart")
      .then((res)=>{
          console.log(res.data)
          setcartpd(res.data)
      })


      const delValue=(id)=>{
        axios.delete("http://localhost:3005/remove/"+ id)
        .then((res)=>{
            alert(res.data)
            window.location.reload()
        })
    }

  return (
    <div>
      <UserNavBar/>
      <Grid container spacing={2}>
      {cartpd.map((val)=>{
          return(
            
            <Grid >
        <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        sx={{ height: 300 }}
        image={val.Image}
        title="Cart page"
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
        <Button color='error' size="large" onClick={()=>{delValue(val._id)}} >DELETE</Button>
        
      </CardActions>
    </Card>
    </Grid>
    
        )
      })}
      </Grid>
      
    </div>
  )
}

export default Cart