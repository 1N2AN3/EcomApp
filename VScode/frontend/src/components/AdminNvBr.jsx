import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const AdminNvBr = () => {
  return (
    <div><AppBar>
            <Toolbar>
                <h3>Flibcard</h3>&nbsp;&nbsp;
                <Link to={'/admin'}><Button variant='contained'>Products</Button></Link>&nbsp;&nbsp;
                <Link to={'/admin/addnewproduct'}><Button variant='contained'>ADD PRODUCT</Button></Link>&nbsp;&nbsp;
                <Link to={'/admin/updateproduct'}><Button variant='contained'>UPDATE PRODUCT</Button></Link>&nbsp;&nbsp;
                <Link to={'/ordersadmin'}><Button variant='contained'>ORDERS</Button></Link>&nbsp;&nbsp;
                <Button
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