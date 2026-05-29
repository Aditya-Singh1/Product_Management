// src/Components/Dashboard.js

import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllProduct, deleteProduct } from "../Services/ProductServices";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const productData = getAllProduct();
    setProducts(productData);
  }, []);

  const handleDelete = (id) => {
    const currentData = JSON.parse(localStorage.getItem("viewProduct"));
    if (currentData && currentData.id === id) {
      localStorage.removeItem("viewProduct");
    }

    deleteProduct(id);
    setProducts(getAllProduct());
  };

  const handleView = (product) => {
    localStorage.setItem("viewProduct", JSON.stringify(product));
    navigate("/view-product");
  };

  return (
    <div className="container mt-4">
      <Link to="/addproduct">
        <button className="btn btn-success mb-3">Add Product</button>
      </Link>

      {products.length === 0 ? (
        <div className="alert alert-info">No products available.</div>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="thead-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Description</th>
              <th>Image</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>{product.price}</td>
                <td>{product.description}</td>
                <td>
                  <img
                    src={product.image || "https://via.placeholder.com/50"}
                    alt="product"
                    width="50"
                    height="50"
                  />
                </td>
                <td>{product.date}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm mb-1 w-100"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </button>
                  <Link to={`/edit-product/${product.id}`}>
                  <button className="btn btn-primary m-1 w-100">Update</button>
                  </Link>

                  <button
                    className="btn btn-info btn-sm w-100"
                    onClick={() => handleView(product)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Dashboard;
