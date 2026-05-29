// src/Services/ProductServices.js

const STORAGE_KEY = 'products';

export const getAllProduct = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const addProduct = (newProduct) => {
  const products = getAllProduct();
  products.push(newProduct);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
};

export const deleteProduct = (id) => {
  const products = getAllProduct();
  const updated = products.filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const updateProduct = (updatedProduct) => {
    const products = getAllProduct();
    const updatedList = products.map((p) =>
      p.id === updatedProduct.id ? updatedProduct : p
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  };
