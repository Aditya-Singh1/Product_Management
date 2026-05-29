import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../UserContext";
import { useNavigate } from "react-router-dom";

let Navbar = () => {
    const {user, setUser} = useContext(UserContext)
    const logged =  localStorage.getItem("loggedUser")

    const navigate = useNavigate()

    let handleLogout = (e) => {
        e.preventDefault()
        localStorage.removeItem("loggedUser")
        setUser(null)
        navigate("/login")
      }

    return(
        <nav>
           <Link to={"/"}>Home</Link> <span> | </span>
           <Link to={"/dashboard"}>Dashboard</Link> <span> | </span>
           <Link to={"/register"}>Register</Link> <span> | </span>
           <Link to={"/login"}>Login</Link> <span> | </span>
           {user &&  <span style={{color:"white",marginLeft:"30px",}}>User: <span style={{color:"white"}}>{user?.name}  {user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase()}</span></span>}
           {logged && <button id="logout_btn" onClick={handleLogout} style={{width:"6%", color:"red", marginLeft:"900px"}}>Logout</button>}
        </nav>
    )
}

export default Navbar