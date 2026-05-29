import React, { useContext, useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import { NavLink, useNavigate} from 'react-router-dom';
import { Navigate } from 'react-router-dom';
function Dashboard() {
  // const{user}=useContext();
  // const navigate=useNavigate();





  // fetching data
  let[products,setProduct]=useState([])

  useEffect(()=>{
    const storedProduct=JSON.parse(localStorage.getItem('products'))||[]
    setProduct(storedProduct)
  },[])
  return (
    <div>
      <button className='btn btn-success m-2'><NavLink to="/Addproduct" style={{textDecoration:"none",color:'whitesmoke'}}>Addproduct</NavLink>
      </button>
      <table className="table">
  <thead>
    <tr>
      <th scope="col">Id</th>
      <th scope="col">Name</th>
      <th scope="col">Catagorie</th>
      <th scope="col">Price</th>
      <th scope="col">Description</th>
      <th scope="col">Image</th>
      <th scope="col">Date</th>
      <th scope="col">Action</th>
    </tr>
  </thead>
  <tbody>
    {/* {
      products.map((product)=>(<tr>{product.id}</tr>))
    } */}
    <tr>
      <th scope="row"></th>
      <td>Mark</td>
      <td>Otto</td>
      <td>@mdo</td>
      <td>@mdo</td>
      <td>@mdo</td>
      <td>@mdo</td>
      <td> 
        <button className='btn btn-danger m-1 w-20'>Delete</button>
        <button className='btn btn-primary m-1 w-20'>Update</button>
        <button className='btn btn-success m-1 w-20'>Create</button>
      </td>
       
    </tr>
     
  </tbody>
</table>
    </div>
  )
}

export default Dashboard
