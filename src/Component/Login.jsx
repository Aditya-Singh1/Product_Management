import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css';

 
function Login() {
let navigate=useNavigate()

    let[logindata,setLoginData]=useState({emp_id:"",pass:""})
    const[err,setErr]=useState("");


let  handle_change=(e)=>{

 setLoginData({...logindata,[e.target.name]:e.target.value})

}

// handle submit 

   let handle_submit=(e)=>{

        e.preventDefault()

        let {emp_id,pass}=logindata;

        let storeData=localStorage.getItem(emp_id);

        if (storeData){
            let userData=JSON.parse(storeData)
            if (userData.password===pass){
                // check role 
                if (userData.role==="admin" || userData.role==="Admin"){
                    navigate("/dashboard")
                }
                else{
                    navigate("/home")
                }
                
            }else{setErr("Incorrect Password")}
        }else{setErr("Incorrect Login ID")}
    }


  return (
    <div className='LoginForm'>
        <h3>Login Now</h3>
        <br />
        <form action="" onSubmit={handle_submit}>
            
        <p><label for="">coustomer ID</label></p>
        <p><input type="text" name='emp_id' onChange={handle_change}  value={logindata.emp_id} placeholder='costomer_id' /></p>
      
        
        <p><label for="">coustomer Password</label></p>
        <p><input  type="password" name='pass' onChange={handle_change} value={logindata.pass} placeholder='Create a password' /></p>
    
        <p><button type='submit'>ClickMe</button></p>
      </form>
      <p>
        {err && <p style={{color:"red"}}>{err}</p>}
      </p>
    </div>
  )

}
export default Login
