import { Button, TextField } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div>
        <h1>LOGIN PAGE</h1>
        <TextField label="Username" variant="outlined" /><br /><br />
        <TextField label="Password" variant="outlined" /><br />
        <Link to={'/signup'}><h4>Not Signed in ??? </h4></Link>
        <Link to={'/product'}><Button variant='contained'>Enter</Button></Link>
    </div>
  )
}

export default Login