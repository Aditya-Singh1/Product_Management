import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './Component/Register'
import Dashboard from './Component/Dashboard'
import Nav from './Component/Nav'
import Home from './Component/Home'
import Login from './Component/Login'
import Addproduct from './Component/Addproduct'
 import './Index.css'
function App() {
  return (
    <div>
      <BrowserRouter>
      <Nav/>
      <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Login' element={<Login/>}/>
          <Route path='/Register' element={<Register/>}/>
          <Route path='/Dashboard' element={<Dashboard/>}/>
          <Route path='/AddProduct' element={<Addproduct/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
