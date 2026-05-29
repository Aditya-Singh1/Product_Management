// src/Components/AddProduct.js

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../Services/ProductServices";

const AddProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    id: Date.now(),
    name: "",
    category: "",
    price: "",
    description: "",
    image: "",
    date: new Date().toISOString().split("T")[0],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        image: reader.result, // base64 image string
      }));
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addProduct(formData);
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h3>Add Product</h3>
      <form onSubmit={handleSubmit}>
        {["name", "category", "price", "description"].map((field) => (
          <div className="mb-3 w-50" key={field}>
            <label className="form-label">{field.toUpperCase()}</label>
            <input
              type="text"
              className="form-control"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}

        {/* Image Upload Field */}
        <div className="mb-3 w-50">
          <label className="form-label">IMAGE</label>
          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        {/* Preview uploaded image */}
        {formData.image && (
          <div className="mb-3">
            <img
              src={formData.image}
              alt="preview"
              style={{ width: "100px", height: "100px", objectFit: "cover" }}
            />
          </div>
        )}

        <button type="submit" className="btn btn-success">Add</button>
      </form>
    </div>
  );
};

export default AddProduct;
