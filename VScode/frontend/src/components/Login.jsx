import { Box, Button, Paper, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {
  const [input, setInput] = useState({ Email: "", password: "" })
  const navigate = useNavigate()

  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value })
    console.log(input)
  }

  const loginHandler = () => {
    axios.post("http://localhost:3005/login", input)
      .then((res) => {
        alert(res.data.message)
        console.log(res.data.message)
        if (res.data.message === "Logged in successfully") {
          localStorage.setItem('user', JSON.stringify({
          email: res.data.email,  
          name: res.data.name,
          userType: res.data.userType,
          id: res.data.userId
        }))
          
          if (res.data.userType === "admin") {
            navigate("/admin");
          } else {
            navigate("/product");
          }
        }
      })
      .catch((err) => {
        console.log("Connect to Network:", err)
        alert("Connect to Network")
      })
  }
  
  return (
    <div  >
      
      <Typography variant='h4'>LOGIN</Typography>
      <TextField
        variant='outlined'
        label="Email"
        name="Email"
        value={input.Email}
        onChange={inputHandler}
      /><br /><br />

      <TextField
        variant='outlined'
        label="Password"
        name="password"
        type="password"
        value={input.password}
        onChange={inputHandler}
      /><br /><br />
        <Link to={'/signup'}><h4>Not Signed in ??? </h4></Link><br/>
      <Button variant='contained' onClick={loginHandler}>Login</Button>
     
    </div>
  )
}

export default Login