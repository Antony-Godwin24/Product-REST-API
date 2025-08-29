import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import api from './api';
const Update = () => {
  const [prodId, setProdId] = useState('');
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodDesc, setProdDesc] = useState('');
    const navigate=useNavigate()
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(
        `http://localhost:3500/products/${prodId}`,
        { prodName, prodPrice, prodDesc }
      );

      if (res.data.message.includes('updated')) {
        toast.success('Product updated successfully!');
        setProdId('')
        setProdName('')
        setProdPrice('')
        setProdDesc('')
        navigate('/home')
      } else {
        toast.error('Update failed!');
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response ? err.response.data.message : 'Something went wrong!');
    }
  };

  return (
    <div>
      <h1>Update Product</h1>
      <form onSubmit={handleUpdate}>
        <div>
          <label>Product ID: </label>
          <input type="number" value={prodId} onChange={(e) => setProdId(e.target.value)} placeholder="Enter Product ID" required />
        </div>

        <div>
          <label>New Name: </label>
          <input type="text" value={prodName} onChange={(e) => setProdName(e.target.value)} placeholder="Enter new product name" required/>
        </div>

        <div>
          <label>New Price: </label>
          <input type="number" value={prodPrice} onChange={(e) => setProdPrice(e.target.value)} placeholder="Enter new product price" required />
        </div>

        <div>
          <label>New Description: </label>
          <input type="text" value={prodDesc} onChange={(e) => setProdDesc(e.target.value)} placeholder="Enter new product description" required />
        </div>

        <button type="submit">Update Product</button>
      </form>
    </div>
  );
};

export default Update;
