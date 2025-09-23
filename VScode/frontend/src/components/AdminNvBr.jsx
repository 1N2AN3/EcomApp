import { AppBar, Avatar, Button, Toolbar, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'
import profile_logo from './images/pic.png'

const AdminNvBr = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  return (
    <div><AppBar sx={{bgcolor:'#080707'}}>
            <Toolbar>
                <h3>Flibcard</h3>&nbsp;&nbsp;
                <Link to={'/admin'}><Button sx={{bgcolor:'#4d4545ff'}} variant='contained'>Products</Button></Link>&nbsp;&nbsp;
                <Link to={'/admin/addnewproduct'}><Button sx={{bgcolor:'#4d4545ff'}} variant='contained'>ADD PRODUCT</Button></Link>&nbsp;&nbsp;
                <Link to={'/admin/updateproduct'}><Button sx={{bgcolor:'#4d4545ff'}} variant='contained'>UPDATE PRODUCT</Button></Link>&nbsp;&nbsp;
                <Link to={'/ordersadmin'}><Button sx={{bgcolor:'#4d4545ff'}} variant='contained'>ORDERS</Button></Link>&nbsp;&nbsp;
                <Typography variant="body1" sx={{ mx: 2 }}>
                  Hi, {user.name}
                </Typography>
                <Link to="/profile">
                  <Avatar alt="Remy Sharp" src={profile_logo} />
                </Link> &nbsp;&nbsp;&nbsp;&nbsp;
                <Button
                sx={{bgcolor:'#f17d7dff'}}
                onClick={() => {
                localStorage.clear()
                window.location.href = "/"}}
                variant='contained'color='error'
                >
              LOG OUT
              </Button>&nbsp;&nbsp;
            </Toolbar>
        </AppBar></div>
  )
}

export default AdminNvBr