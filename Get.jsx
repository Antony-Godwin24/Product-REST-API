import React, { useEffect, useState } from 'react';
import axios from 'axios';
import api from './api';
const Get = () => {
  const [products, setProducts] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);       

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("http://localhost:3500/products");
        console.log("Products from API:", res.data); 
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(err.response ? err.response.data.message : err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div>
      <h1>Products List</h1>
      {products.length > 0 ? (
        <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price (₹)</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.prodId}>
                <td>{product.prodId}</td>
                <td>{product.prodName}</td>
                <td>{product.prodPrice}</td>
                <td>{product.prodDesc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No products found</p>
      )}
    </div>
  );
};

export default Get;
