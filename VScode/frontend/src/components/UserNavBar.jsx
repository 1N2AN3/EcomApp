import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'


const UserNavBar = () => {
  return (
    <div>
        
        <AppBar>
            <Toolbar>
                <h3>Flibcard</h3>&nbsp;&nbsp;
                <Link to={'/product'}><Button variant='contained'>Products</Button></Link>&nbsp;&nbsp;
                <Link to={'/cart'}><Button variant='contained'>Cart</Button></Link>&nbsp;&nbsp;
                <Link to={'/profile'}><Button variant='contained'>Profile</Button></Link>&nbsp;&nbsp;
                
               <Button
                onClick={() => {
          localStorage.clear()
          window.location.href = "/"
                       }}
                  variant='contained'color='error'>LOG OUT</Button>&nbsp;&nbsp;
            </Toolbar>
        </AppBar>
    </div>
  )
}

export default UserNavBar