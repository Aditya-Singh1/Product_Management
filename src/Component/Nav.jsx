// import React, { useContext} from 'react'
import { NavLink } from 'react-router-dom'
 import './Nav.css'
 
let logged=localStorage.getItem('LoggedUser')
const handleLogout=()=>{
    localStorage.removeItem('LoggedUser');
    window.location.href="./Login.jsx";
}
function Nav() {
    // const{user}=useContext(userContext)
  return (
    <div className="Header">
    <NavLink to="/" className="navLink">Home</NavLink>
    <NavLink to="/Register" className="navLink">Register</NavLink>
    <NavLink to="/Login" className="navLink">Login</NavLink>
    <NavLink to="/Dashboard" className="navLink">Dashboard</NavLink>
      {logged&&(<NavLink onClick={handleLogout} className="navLink">logOut</NavLink>)}
    {/* {user&& (<span>{user.role}:{user?.name}</span>)} */}
    {/* <NavLink>Logout</NavLink> */}
    </div>
 
  )
}

export default Nav
