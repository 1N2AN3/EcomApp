import React from 'react'
import UserNavBar from './UserNavBar'
import { Box, Paper, Typography } from '@mui/material'
import profile_logo from './images/pic.png'
import AdminNvBr from './AdminNvBr'


const Profile = () => {
   const user = JSON.parse(localStorage.getItem('user'))
  return (
    
    <div>{user.userType =='user' ? (<UserNavBar/>) : (<AdminNvBr/>) }
      
      <Box sx={{ padding: 3 }}>
        <Paper elevation={3} sx={{ padding: 2, maxWidth: 500, margin: 'auto' }}>
              <div className="profile-photo-container">
            <img src={profile_logo} alt="///ERROR 404!///" className="profile-photo" />
            <div className="status-indicator" title="Online"></div>
        </div>
        <Typography sx={{fontSize: 42,fontWeight: 700,letterSpacing: -1}}>
          {user.name || 'Not available'}
        </Typography>
        <Typography sx={{fontSize: 24,fontStyle: "italic",fontWeight: 500,color: "#088ec7ff"}}>
          {user.email || 'Not available'}
        </Typography>
        <p className="badge" >
          {user.userType || 'Not available'}
        </p>
        <div className="badge">Verified</div>
      </Paper>
      </Box>

    </div>
    
  )
}

export default Profile