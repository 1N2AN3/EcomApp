import { Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {
  const [input, setInput] = useState({ Email: "", Password: "" })
  const navigate = useNavigate()

  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value })
  }

  const loginHandler = () => {
    axios.post("http://localhost:3005/login", input)
      .then((res) => {
        alert(res.data.message)
        console.log("Login response:", res.data)

        if (res.data.success) {
          localStorage.setItem('user', JSON.stringify({
            email: res.data.email,
            name: res.data.name,
            userType: res.data.userType,
            userId: res.data.userId
          }));

          if (res.data.userType === "admin") {
            navigate("/admin");
          } else {
            navigate("/");
          }
        }
      })
      .catch((err) => {
        console.log("Login Error:", err)
        alert("Connect to Network")
      })
  }

  return (
    <div>
      <Typography variant="h4">LOGIN</Typography>
      <TextField
        variant="outlined"
        label="Email"
        name="Email"
        value={input.Email}
        onChange={inputHandler}
      /><br /><br />

      <TextField
        variant="outlined"
        label="Password"
        name="Password"
        type="password"
        value={input.Password}
        onChange={inputHandler}
      /><br /><br />

      <h4>Doesn't Have An Account <Link to={'/signup'}>Sign Up!!!</Link><br /></h4>
      <Button variant="contained" onClick={loginHandler}>Login</Button>
    </div>
  )
}

export default Login
