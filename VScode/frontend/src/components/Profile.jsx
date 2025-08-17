import React from 'react'
import UserNavBar from './UserNavBar'
import { Image } from '@mui/icons-material'
import profile_logo from './images/cat.png'


const Profile = () => {
  return (

    <div>
      <UserNavBar/><br/><br/><br/>
              <div className="profile-photo-container">
            <img src={profile_logo} alt="///ERROR 404!///" className="profile-photo" />
            <div className="status-indicator" title="Online"></div>
        </div>
        <h1 className="username">CALL USERNAME</h1>
        <p className="user-handle">CALL MAIL ID</p>
        
        <div className="badge">ADMIN/USER ???</div>
        <div className="badge">Verified</div>

    </div>
  )
}

export default Profile