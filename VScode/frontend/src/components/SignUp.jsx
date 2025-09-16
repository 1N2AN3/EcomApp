import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import UserNavBar from './UserNavBar'

const SignUp = () => {
  const [enter, setEnter] = useState({ Username:"", Email:"", Password:"", ConfirmPassword:"" })
  const navigate = useNavigate()

  const inputHandler = (e) => {
    setEnter({ ...enter, [e.target.name]: e.target.value })
  }

  const addHandler = () => {
    if (enter.Password.length<8) {
      alert("Create A Strong Password")
    }
    if (enter.Password !== enter.ConfirmPassword) {
      alert("Passwords do not match")
      return;
    }

    // exclude ConfirmPassword before sending to backend
    const userData = {
      Username: enter.Username,
      Email: enter.Email,
      Password: enter.Password
    };

    axios.post("http://localhost:3005/signup", userData)
      .then((res) => {
        if (res.data.success) {
          alert(res.data.message);
          navigate("/login");
        } else {
          alert(res.data.message);
        }
      })
      .catch((err) => {
        console.log("SignUp Error:", err)
        alert("Connect to Network")
      })
  }

  return (
    <div>
      <form method="post">
        <h1>Sign Up</h1>
        <TextField label="Username" variant="outlined" name="Username" value={enter.Username} onChange={inputHandler} /><br /><br />
        <TextField label="E-Mail Id" variant="outlined" name="Email" value={enter.Email} onChange={inputHandler} /><br /><br />
        <TextField label="Password" type="password" variant="outlined" name="Password" value={enter.Password} onChange={inputHandler} /><br /><br />
        <TextField label="Confirm Password" type="password" variant="outlined" name="ConfirmPassword" value={enter.ConfirmPassword} onChange={inputHandler} /><br /><br />
        
       <h4>Already Signed up?  <Link to={'/login'}>Login !!!</Link><br/></h4>
        <Button variant="contained" onClick={addHandler}>Enter</Button>
      </form>
    </div>
  )
}

export default SignUp