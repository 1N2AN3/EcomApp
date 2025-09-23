import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import React from 'react';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import { Link, useNavigate } from 'react-router-dom'
import profile_logo from './images/pic.png'
import Avatar from '@mui/material/Avatar';

const UserNavBar = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div>
      <AppBar sx={{bgcolor:'#000000ff'}} position="fixed">
        <Toolbar>
          <Typography variant="h5" sx={{ flexGrow: 2 }}>
            Flipcard
          </Typography>

          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Link to="/"><Button sx={{bgcolor:'#4d4545ff'}} variant="contained">Products</Button></Link>
            <Link to="/cart"><Button sx={{bgcolor:'#4d4545ff'}} variant="contained"><ShoppingCartIcon/></Button></Link>
            <Link to="/orders"><Button sx={{bgcolor:'#4d4545ff'}} variant="contained">Orders</Button></Link>

            {user ? (
              <>
                <Typography variant="body1" sx={{ mx: 2 }}>
                  Hi, {user.name}
                </Typography>
                <Link to="/profile">
                  <Avatar alt="Remy Sharp" src={profile_logo} />
                </Link>
                <Button sx={{bgcolor:'#f34646ff'}} onClick={handleLogout} variant="contained">
                  LOG OUT
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button sx={{bgcolor:'#e95151ff'}} variant="contained" >Login</Button>
              </Link>
            )}
          </Box>
        </Toolbar>
      </AppBar>
    </div>
  );
};

export default UserNavBar;