import React, { useState } from 'react'
import './Addproduct.css'
function Addproduct() {
    const [product,setProduct]=useState({
id:"",
dateTime:"",
name:"",
price:"",
description:"",
catagories:"",
image:""

    })
// generate product id using time stamp
   const genrateProductID=()=>{

const timestamp=Date.now().toString().slice(-5);
return `Product${timestamp}`
    
}

// get current date time

const getCurrentTime=()=>{
    return new Date().toLocaleString()
}

// handle input change 

const handleChange=(e)=>{
const{name,value,files}=e.target;
if(name==='image' && files.length>0){
    const reader= new FileReader()
    reader.onloadend=()=>{
        setProduct((prev)=>({...prev,image:reader.result}))
    }
    reader.readAsDataURL(files[0])
}else{
    setProduct((prev)=>({...prev,[name]:value}))
}
}



// handle submit 

const handleSubmit=(e)=>{
    e.preventDefault()
    const id=genrateProductID();
    const time_stamp=getCurrentTime();
    const newProduct={...product,id,time_stamp}
    let storedProduct=JSON.parse(localStorage.getItem('products')) || []
    // add the new product
    storedProduct.push(newProduct)
    // localStorage.setItem(id,JSON.stringify(newProduct))
     localStorage.setItem('products',JSON.stringify(newProduct))
    alert("Product Added successfull");

    setProduct({
        id:"",
        dateTime:"",
        name:"",
        price:"",
        description:"",
        catagories:"",
        image:""  
    });
}
  return (
    
       <div>
       {/* <center> <h3>This is Register Page</h3></center> */}
           <br />
             <div className="main">
            <div className="form-div">
                <p className="head">AddProduct</p>
                <form action="" onSubmit={handleSubmit}>
                     

                    <div className="box">
                    <p><label for="">productImage</label> </p>
                      <input style={{border:"1px solid black"}} name="image" type='file' onChange={handleChange} />
                    </div><br />

                    {/* <div className="box">
                        <p><label For="">Customer Name</label></p>
                        <input type="text"  onChange={handleChange} name="name" value={product.name} placeholder="Enter Your name" />
                    </div> */}

                    <div className="box">
                        <p><label for="">Product Name</label></p>
                        <input type="text" onChange={handleChange} value={product.name} name="name" placeholder="Enter Your product name." />
                    </div><br />

                    <div className="box">
                        <p><label for="">Product Price</label></p>
                        <input type="number" name="price" onChange={handleChange} value={product.price} placeholder="Enter Your Product price" />
                    </div><br />

                    <div className="box">
                        <p><label for="">Product Description</label></p>
                        <textarea className='textArea' type="text" name="description" onChange={handleChange} value={product.description} placeholder="Description" />
                    </div><br />

                    <div className="box">
                        <p><label for="">Product Catagory</label></p>
                        <input type="text" name="catagories" onChange={handleChange} value={product.catagories} placeholder="Catagory" />
                    </div><br />
                    <div className=" box ">
                        <button className='btn btn-success m-2' type="submit">Save</button>
                    </div>

                </form>
            </div>
            </div>
    </div>
    
  )

}
export default Addproduct
