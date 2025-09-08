import { Box, Button, Paper, TextField } from '@mui/material'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import '../App.css'

const SignUp = () => {

        const[enter,setEnter]=useState({Username:"",Email:"",Password:"",ConfirmPassword:""})

        const navigate = useNavigate()

        const inputhandler=(e)=>{
        setEnter({...enter,[e.target.name]:e.target.value})
        console.log(enter)
    }

    const addHandler=()=>{
        axios.post("http://localhost:3005/signup",enter)
        .then((res)=>{
            alert(res.data.message)
            console.log(res.data.message)
            navigate("/")
        })
        .catch((err)=>{
          console.log("SignUp Error : ",err)
          alert("Connect to Network")
        })

    
    }


  return (
    <div><form method="post">
         <h1>Sign Up</h1>
                <TextField label="Username" variant="outlined" name='Username' value={enter.Username} onChange={inputhandler}/><br /><br />
                <TextField label="E-Mail Id" variant="outlined" name='Email' value={enter.Email} onChange={inputhandler}/><br /><br />
                <TextField label="Password" type='password' variant="outlined" name='Password' value={enter.Password} onChange={inputhandler}/><br /><br />
                <TextField label="Confirm Password" type='password' variant="outlined" name='ConfirmPassword' value={enter.ConfirmPassword} onChange={inputhandler}/><br />
                <Link to={'/'}><h4>Already Signed in !!!<br/>Login </h4></Link>
                <Button variant='contained' onClick={addHandler}>Enter</Button>
    
     </form>
    </div>
  )
}

export default SignUp