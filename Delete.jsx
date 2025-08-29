import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import api from './api';
const Delete = () => {
  const [prodId, setProdId] = useState('');
    const navigate=useNavigate();
  const handleDelete = async (e) => {
    e.preventDefault();
    try {
        const confirm=window.confirm('do u want to delete?')
        if(!confirm) return;
      const res = await api.delete(`http://localhost:3500/products/${prodId}`);

      if (res.data.message.includes('deleted')) {
        toast.success('Product deleted successfully!');
        setProdId('');
        navigate('/home')
      } else {
        toast.error('Delete failed!');
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response ? err.response.data.message : 'Something went wrong!');
    }
  };

  return (
    <div>
      <h1>Delete Product</h1>
      <form onSubmit={handleDelete}>
        <input type="number" value={prodId} onChange={(e) => setProdId(e.target.value)} placeholder="Enter Product ID to delete" required />
        <button type="submit">Delete</button>
      </form>
    </div>
  );
};

export default Delete;
