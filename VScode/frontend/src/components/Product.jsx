import React, { useEffect, useState } from 'react'
import UserNavBar from './UserNavBar'
import axios from 'axios'
import { Button, Card, CardContent, CardMedia, Grid, CardActions, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

const Product = () => {
  const [product, setProduct] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetchProductItems();
  }, []);

  const fetchProductItems = async () => {
    try {
      const res = await axios.get('http://localhost:3005/view/product');
      setProduct(res.data);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  const addHandler = async (val) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const userId = user?.userId;

    if (!userId) {
      alert("Please login first!")
      navigate('/login')
      return;
    }

    try {
      const res = await axios.post(`http://localhost:3005/add/cart/${userId}`, {
        productId: val._id,
        quantity: 1,
      })
      alert(res.data.message || "Added to cart");
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("Failed to add product to cart");
    }
  };

  return (
    <div>
      <UserNavBar />
      <Grid container spacing={2} sx={{ marginTop: 8, padding: 2 }}>
        {product.map((val) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={val._id}>
            <Card  sx={{ maxWidth: 300,margin: 'auto' }}>
              <CardMedia
                sx={{ height: 300 }}
                image={val.image}
                title="Product page"
              />
              <CardContent>
                <Typography gutterBottom variant="h5">
                  {val.productname}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {val.description}
                </Typography><br />
                <Typography sx={{color:'red',fontWeight:600}}>
          PRICE : ₹ {val.price}
        </Typography>
              </CardContent>
              <CardActions>
                <Button size="large" onClick={() => addHandler(val)}>
                  Add to Cart
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Product;