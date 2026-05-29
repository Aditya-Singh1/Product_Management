// src/Components/ViewProduct.js

import React from "react";

const ViewProduct = () => {
  const product = JSON.parse(localStorage.getItem("viewProduct"));

  if (!product) return <div className="container mt-4">No product selected.</div>;

  return (
    <div className="container mt-4">
      <h3>Product Details</h3>
      <ul className="list-group">
        {Object.entries(product).map(([key, value]) => (
          <li className="list-group-item" key={key}>
            <strong>{key.toUpperCase()}: </strong> {key === "image" ? (
              <img src={value} alt="product" width="100" />
            ) : (
              value
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ViewProduct;
  