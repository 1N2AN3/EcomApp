import React, { useState, useEffect } from 'react';
import {
  Button,
  TextField,
  MenuItem,
  Typography,
  Box,
} from '@mui/material';
import AdminNvBr from './AdminNvBr';
import axios from 'axios';

const UpdateProduct = () => {
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [product, setProduct] = useState({
    productname: '',
    description: '',
    price: '',
    image: ''
  });

  // Fetch all products
  useEffect(() => {
    axios.get('http://localhost:3005/view/product')
      .then(res => setProducts(res.data))
      .catch(err => console.error('Error fetching products:', err));
  }, []);

  // Fetch data of selected product
  useEffect(() => {
    if (selectedProductId) {
      const selected = products.find(p => p._id === selectedProductId);
      if (selected) {
        setProduct({
          productname: selected.productname,
          description: selected.description,
          price: selected.price,
          image: selected.image
        });
      }
    }
  }, [selectedProductId, products]);

  const inputHandler = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const updateHandler = () => {
    if (!selectedProductId) {
      alert('Please select a product to update');
      return;
    }

    axios.put(`http://localhost:3005/update/product/${selectedProductId}`, product)
      .then(res => {
        alert('Product updated successfully!');
        window.location.reload();
      })
      .catch(err => {
        console.error('Update error:', err);
        alert('Error updating product.');
      });
  };

  return (
    <div>
      <AdminNvBr />
      <Box sx={{ padding: 3, marginTop: 5 }}>
        <Typography variant="h5" gutterBottom>UPDATE PRODUCT</Typography>

        <TextField
          select
          fullWidth
          label="Select Product"
          value={selectedProductId}
          onChange={(e) => setSelectedProductId(e.target.value)}
          sx={{ mb: 3 }}
        >
          {products.map((p) => (
            <MenuItem key={p._id} value={p._id}>
              {p.productname}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          fullWidth
          label="Product Name"
          name="productname"
          value={product.productname}
          onChange={inputHandler}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          label="Description"
          name="description"
          value={product.description}
          onChange={inputHandler}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          label="Price"
          name="price"
          value={product.price}
          onChange={inputHandler}
          type="number"
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          label="Image Link"
          name="image"
          value={product.image}
          onChange={inputHandler}
          sx={{ mb: 3 }}
        />

        <Button variant="contained" color="primary" onClick={updateHandler}>
          Update Product
        </Button>
      </Box>
    </div>
  );
};

export default UpdateProduct;
