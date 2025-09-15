import React, { useEffect, useState } from 'react'
import UserNavBar from './UserNavBar'
import axios from 'axios'
import { Button, Card, CardActions, CardContent, CardMedia, Grid, Typography } from '@mui/material'


const Cart = () => {

  const [cart, setCart] = useState([]);

    useEffect(() => {
         fetchCartItems();
       }, [])
   
       const fetchCartItems = async () => {
       try {
         const res = await axios.get('http://localhost:3005/view/cart')
         setCart(res.data);
       } catch (err) {
         console.error('Error fetching cart items:', err)
       }
     }


      const delValue=(id)=>{
        axios.delete("http://localhost:3005/remove/cart/"+ id)
        .then((res)=>{
            alert(res.data)
            window.location.reload()
        })
    }

  return (
    <div>
      <UserNavBar/>
      <Grid  container spacing={2}>
      {cart.map((val)=>{
          return(
            
            <Grid key={val._id}>
        <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        sx={{ height: 300 }}
        image={val.image}
        title="Cart page"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
            {val.productname}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {val.description}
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