import React, { useEffect, useState } from 'react'
import UserNavBar from './UserNavBar'
import axios from 'axios'
import { Button, Card, CardContent, CardMedia, Grid, CardActions, Typography } from '@mui/material'


const Product = () => {
  const [product, setProduct] = useState([]);

    useEffect(() => {
      fetchProductItems();
    }, [])

    const fetchProductItems = async () => {
    try {
      const res = await axios.get('http://localhost:3005/view/product')
      setProduct(res.data);
    } catch (err) {
      console.error('Error fetching cart items:', err)
    }
  }
   const addHandler = (val) => {
  axios.post("http://localhost:3005/add/cart"+ val._id, val)
  .then((res) => {
    console.log(val);
    console.log(res.data);
    alert("Added to cart ");
  })
  .catch(err => {
    console.error("Error adding to cart:", err);
  });
};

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
        title="Product page"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
            {val.productname}
            
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {val.description}
        </Typography><br/>
        <Typography sx={{color:'red',fontWeight:600}}>
          PRICE : ₹ {val.price}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="large" onClick={()=>addHandler(val)} >Add to Cart</Button>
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