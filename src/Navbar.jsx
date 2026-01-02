import React from 'react'
import { Link } from 'react-router'
const Navbar = () => {
  return (
    <div style={{display:'flex', rowGap:"20px", width:'100%'}}>
      <p><Link to='/'>Home</Link></p>
     <p style={{marginLeft:'20px'}}> <Link to='/add'>Add User</Link></p> 
    </div>
  )
}

export default Navbar
