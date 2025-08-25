import React from 'react'

const AdminNvBr = () => {
  return (
    <div><AppBar>
            <Toolbar>
                <h3>Flibcard</h3>&nbsp;&nbsp;
                <Link to={'/admin'}><Button variant='contained'>Products</Button></Link>&nbsp;&nbsp;
                <Link to={'/cart'}><Button variant='contained'>ADD PRODUCT</Button></Link>&nbsp;&nbsp;
                <Link to={'/profile'}><Button variant='contained'></Button></Link>&nbsp;&nbsp;
                
                <Link to={'/'}><Button  variant='contained'color='error'>LOG OUT</Button></Link>&nbsp;&nbsp;
            </Toolbar>
        </AppBar></div>
  )
}

export default AdminNvBr