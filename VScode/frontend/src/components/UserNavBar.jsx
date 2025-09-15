import { AppBar, Box, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'


const UserNavBar = () => {
     const user = JSON.parse(localStorage.getItem('user'))
  return (
    <div>
        
        <AppBar position="fixed">
            <Toolbar>
                <h3>Flibcard</h3>&nbsp;&nbsp;
                <Box sx={{ display: 'flex', gap: 1,alignContent:"baseline" }}>
                <Link to={'/'}><Button variant='contained'>Products</Button></Link>&nbsp;&nbsp;
                <Link to={'/cart'}><Button variant='contained'>Cart</Button></Link>&nbsp;&nbsp;
                &nbsp;&nbsp;
                    {user ? (
                    <>
                     <Link to={'/profile'}>
                      <Button variant='contained'>Profile</Button>
                      </Link>&nbsp;
                        <Button
                          onClick={() => {
                                localStorage.clear()
                                window.location.href = "/"}}
                        variant='contained'color='error'
                        >
                        LOG OUT
                        </Button>
                        </>
                        ) : (
                        <Link to='/login'>
                        <Button variant='contained' color='error'>Login</Button>
                        </Link>
                          )}

                  </Box>
            </Toolbar>
        </AppBar>
    </div>
  )
}

export default UserNavBar