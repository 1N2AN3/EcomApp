import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const SignUp = () => {

        var[user,setUser]=useState({Username:"",Email:"",Password:"",ConfirmPassword:""})

    const inputhandler=(e)=>{
        setUser({...user,[e.target.name]:e.target.value})
        console.log(user)
    }

    const addHandler=()=>{
        axios.post("http://localhost:3005/add",user)
        .then((res)=>{
            alert("Signup Complete")
        })
    
    }


  return (
    <div ><form method="post">
         <h1>Sign Up</h1>
                <TextField label="Username" variant="outlined" name='Username' value={user.Username} onChange={inputhandler}/><br /><br />
                <TextField label="E-Mail Id" variant="outlined" name='Email' value={user.Email} onChange={inputhandler}/><br /><br />
                <TextField label="Password" variant="outlined" name='Password' value={user.Password} onChange={inputhandler}/><br /><br />
                <TextField label="Confirm Password" variant="outlined" name='ConfirmPassword' value={user.ConfirmPassword} onChange={inputhandler}/><br />
                <Link to={'/'}><h4>Already Signed in !!!<br/>Login </h4></Link>
                <Link to={'/'}><Button variant='contained' onClick={addHandler}>Enter</Button></Link>
    </form>
    </div>
  )
}

export default SignUp