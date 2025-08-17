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
            alert(res.data)
        })
    
    }


  return (
    <div>
         <h1>Sign Up</h1>
                <TextField label="Username" variant="outlined"  onChange={inputhandler}/><br /><br />
                <TextField label="E-Mail Id" variant="outlined" onChange={inputhandler}/><br /><br />
                <TextField label="Password" variant="outlined"  onChange={inputhandler}/><br /><br />
                <TextField label="Confirm Password" variant="outlined" onChange={inputhandler}/><br />
                <Link to={'/'}><h4>Already Signed in !!! </h4></Link>
                <Link to={'/product'}><Button variant='contained' onClick={addHandler}>Enter</Button></Link>
    </div>
  )
}

export default SignUp