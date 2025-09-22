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
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, [])

  const delValue = async (productId) => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    const userId = user?.userId;

    if (!userId) {
      alert("Please login first!");
      navigate('/login');
      return;
    }

    const res = await axios.delete(
      `http://localhost:3005/remove/order/${userId}/${productId}`
    );

    if (res.data.success) {
      alert(res.data.message);
      setOrders(Array.isArray(res.data.orders) ? res.data.orders : []);
    } else {
      alert("Something went wrong while removing the item.");
    }
    window.location.reload()
  } catch (err) {
    console.error("Error deleting order item:", err);
  }
}

  const fetchOrders = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const userId = user?.userId;
      if (!userId) return;
      const res = await axios.get(`http://localhost:3005/view/orders/${userId}`);
      if (res.data.success) {
        setOrders(Array.isArray(res.data.orders) ? res.data.orders : []);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  const calculateTotal = () => {
    return orders.reduce((total, val) => {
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

          {orders.length === 0 ? (
            <Typography variant="body1" sx={{ mt: 2 }}>
              No recent orders.
            </Typography>
          ) : (
            <>
              <List>
                {orders.filter(val => val.product !== null).map((val) => (
                  <ListItem key={val.product._id}>
                    <ListItemText
                      primary={`${val.product.productname} (x${val.quantity})`}
                      secondary={`₹${val.product.price} × ${val.quantity} = ₹${val.product.price * val.quantity}`}
                    />
                    <>
              <br />
              <strong>Status:</strong> {val.status}
            </>&nbsp;&nbsp;&nbsp;&nbsp;<p style={{color: 'red',cursor: 'pointer'}} onClick={()=>{delValue(val.product._id)}}>Cancel</p> 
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
