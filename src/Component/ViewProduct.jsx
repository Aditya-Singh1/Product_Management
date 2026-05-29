import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function ViewProduct() {
    const[Product,setProduct]=useState(null);
    const navigate=useNavigate();

     useEffect(()=>{
        
        const data=localStorage.getItem("viewProduct")
        if(data){
            setProduct(JSON.parse(data))

        }else{
            navigate('/Dashboard');
        }
    })
  return (
    <div>
      
    </div>
  )
}

export default ViewProduct
