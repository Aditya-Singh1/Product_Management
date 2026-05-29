import React, { useState ,} from "react";
import { useNavigate } from "react-router-dom";



let Register=()=>{

    let navigate=useNavigate()
    
    let[formData,setFormData]=useState({role:"",name:"",mobile:"",email:"",password:""})

    let handleChange=(e)=>{
        let updateFromData={
            ...formData,
            [e.target.name]:e.target.value,
           
            
        }
        console.log("Updated",updateFromData)
        setFormData(updateFromData)
    }
    //handle submit to send data to localstorage

    let handleSubmit=(e)=>{
        e.preventDefault();
        let Emp_id=formData.emp_id || Date.now().toString().slice(-5)
        console.log("Generated Emp ID:",Emp_id)

        let updateFromData={
            ...formData,
            emp_id:Emp_id,

        }

        localStorage.setItem(Emp_id,JSON.stringify(updateFromData))
        console.log(Emp_id)
        alert(`your emp id : ${Emp_id}`)

        setFormData(
            {
                role:"",name:"",mobile:"",email:"",password:"",
            }
        )

        console.log("Data Saved to Database.")

        navigate("/login")

        
    }

    // applying required
    // useEffect(()=>{
    //     let inputs=document.querySelectorAll('input','select');
    //     inputs.forEach(input=>{
    //         input.required=true
    //     })
    //     console.log("REQUIRED APPLIIED")
    // },[])

    return(
        <div > 
            {/* <center><h1 >Register Here</h1></center> */}
            <div className="main">
            <div className="form-div">
                <p id="p1">Register Now</p>
                <form action="" onSubmit={handleSubmit}>
                    <div className="box">
                        <p><label htmlFor="">Role</label></p>
                        <select name="Role" value={formData.role} onChange={handleChange}>
                            <option value="admin">Admin</option>
                            <option value="staff">Staff</option>
                            
                        </select>

                    </div>

                    <div className="box">
                        <p><label htmlFor="">Customer Name</label></p>
                       <input type="text" name="name" value={formData.name}  onChange={handleChange} />

                    </div>
                    
                    <div className="box">
                        <p><label htmlFor="">Mobile Number</label></p>
                       <input type="numer" name="mobile" value={formData.mobile} onChange={handleChange}  />

                    </div>
                    <div className="box">
                        <p><label htmlFor="">Email</label></p>
                       <input type="Email" name="email" value={formData.email} onChange={handleChange}  />

                    </div>
                    <div className="box">
                        <p><label htmlFor="">Password</label></p>
                       <input type="Password" name="password" value={formData.password} onChange={handleChange} />

                    </div>
                    <button className="btn btn-primary m-1 w-90"  type="Submit"> Register Now</button>

                </form>

            </div>
            </div>
        </div>
    )
}

export default Register