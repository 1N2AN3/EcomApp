// Orders.jsx
import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  Box,
} from '@mui/material';
import UserNavBar from './UserNavBar';
import axios from 'axios';

const Orders = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const userId = user?.userId;
      if (!userId) return;

      const res = await axios.get(`http://localhost:3005/view/cart/${userId}`);
      if (res.data.success) {
        setCart(Array.isArray(res.data.cart) ? res.data.cart : []);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  const calculateTotal = () => {
    return cart.reduce((total, val) => {
      if (!val.product) return total;
      return total + val.product.price * val.quantity;
    }, 0);
  };

  return (
    <div>
      <UserNavBar />
      <Container maxWidth="md" sx={{ marginTop: 8 }}>
        <Paper elevation={3} sx={{ padding: 4 }}>
          <Typography variant="h5" gutterBottom>
            Your Orders 🧾
          </Typography>

          {cart.length === 0 ? (
            <Typography variant="body1" sx={{ mt: 2 }}>
              No recent orders.
            </Typography>
          ) : (
            <>
              <List>
                {cart.filter(val => val.product !== null).map((val) => (
                  <ListItem key={val.product._id}>
                    <ListItemText
                      primary={`${val.product.productname} (x${val.quantity})`}
                      secondary={`₹${val.product.price} × ${val.quantity} = ₹${val.product.price * val.quantity}`}
                    />
                  </ListItem>
                ))}
              </List>
              <Divider sx={{ my: 2 }} />
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h6">Total: ₹{calculateTotal()}</Typography>
              </Box>
            </>
          )}
        </Paper>
      </Container>
    </div>
  );
};

export default Orders;
