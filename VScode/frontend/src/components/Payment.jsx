import React, { useEffect, useState } from 'react';
import {Container,Typography,TextField, Button,Paper,Box,Divider,List,ListItem,ListItemText,} from '@mui/material';
import UserNavBar from './UserNavBar';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [upiId, setUpiId] = useState('')
  const [cart, setCart] = useState([])
  const navigate = useNavigate()
  useEffect(() => { fetchCartItems();}, [])

const placeOrder = async () => {
  try {
    const user = JSON.parse(localStorage.getItem('user'))
    const userId = user?.userId
    const res = await axios.post(`http://localhost:3005/place-order/${userId}`, {
      address,
      phone
    })
    if (res.data.success) {
      alert("Order placed successfully!");
      navigate('/orders');
    } else {
      alert(res.data.message || "Failed to place order");
    }
  } catch (err) {
    console.error("Error placing order:", err);
    alert("Something went wrong!");
  }
}
  const fetchCartItems = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const userId = user?.userId;
      if (!userId) {
        alert('Please login first!');
        return;
      }
      const res = await axios.get(`http://localhost:3005/view/cart/${userId}`);
      if (res.data.success) {
        setCart(Array.isArray(res.data.cart) ? res.data.cart : []);
      } else {
        setCart([]);
      }
    } catch (err) {
      console.error('Error fetching cart items:', err);
      setCart([]);
    }
  }
  const calculateTotal = () => {
    return cart.reduce((total, val) => {
      if (!val.product) return total;
      return total + val.product.price * val.quantity;
    }, 0)
  }
  const validateUpiId = (id) => {
    const upiRegex = /^[\w.-]+@[\w]+$/i;
    return upiRegex.test(id);
  }
  const handleUpiPayment = () => { 
    if (!upiId) {
      alert('Please enter a UPI ID.');
      return;
    }
    if (!validateUpiId(upiId)) {
      alert('Please enter a valid UPI ID (e.g., xyz@upi).');
      return;
    }
    alert(`Payment of ₹${calculateTotal()} successful using UPI ID: ${upiId}`)
    placeOrder()
    navigate('/orders');
  }
  const handlePayOnDelivery = () => {
  if (!address || !phone) {
    alert('Please provide both address and phone number for "Pay on Delivery".');
    return;
  }
  alert(`Order placed successfully! Please pay ₹${calculateTotal()} on delivery.`);
  placeOrder()}
  return (
    <div>
      <UserNavBar />
      <Container maxWidth="md" sx={{ marginTop: 8 }}>
        <Paper elevation={3} sx={{ padding: 4 }}>
          <Typography variant="h5" gutterBottom>
            Payment Page
          </Typography>
          <TextField label="Delivery Address" variant="outlined" fullWidth margin="normal"
  value={address} onChange={(e) => setAddress(e.target.value)} required/>
<TextField label="Phone Number" type="tel" variant="outlined" fullWidth
  margin="normal" value={phone} onChange={(e) => setPhone(e.target.value)} required/>
          <TextField label="Enter UPI ID"variant="outlined"fullWidth margin="normal" value={upiId} onChange={(e) => setUpiId(e.target.value)}/>
          <Divider sx={{ my: 3 }} />
          <Typography variant="h6" gutterBottom>PRODUCTS</Typography>
          <List>
            {cart.filter(val => val.product !== null).map((val) => (
              <ListItem key={val.product._id}>
                <ListItemText
                  primary={`${val.product.productname} (x${val.quantity})`}
                  secondary={`₹${val.product.price} × ${val.quantity} = ₹${val.product.price * val.quantity}`}/>
              </ListItem>
            ))}
          </List>
          <Divider sx={{ my: 2 }} />
          <Box display="flex" justifyContent="space-between" alignItems="center" gap={2} flexWrap="wrap">
            <Typography variant="h6" sx={{ flexGrow: 1 }}>Grand Total: ₹{calculateTotal()}</Typography>
            <Button variant="contained"color="primary"size="large" onClick={handleUpiPayment} > Pay Now</Button>
            <Button variant="outlined" color="secondary" size="large"  onClick={handlePayOnDelivery}> Pay on Delivery </Button>
          </Box>
        </Paper>
      </Container>
    </div>
  );
};

export default Payment;
