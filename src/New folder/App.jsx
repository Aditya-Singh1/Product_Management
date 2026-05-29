import React from "react";
import Navbar from "./Components/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Dashboard from "./Components/Dashboard";
import Addproduct from "./Components/Addproduct";
import UserProvider from "./UserContext";
import ViewProduct from "./Components/ViewProduct";
import EditProduct from "./Components/EditProduct";

const App = () => {
  return (
    <UserProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<Register />} />
          <Route path="/addproduct" element={<Addproduct />} />
          <Route path="/view-product" element={<ViewProduct />} />
          <Route path="/edit-product/:id" element={<EditProduct />} />

        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
};

export default App;