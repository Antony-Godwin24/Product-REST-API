import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <h1>Welcome home</h1>
      <p><Link to="/getProduct">Show Products</Link></p>
      <p><Link to="/postProduct">Add Product</Link></p>
      <p><Link to="/updateProduct">Update Product</Link></p>
      <p><Link to="/deleteProduct">Delete Product</Link></p>
      <p><Link to='/logout'>Logout</Link></p>
    </div>
  );
};

export default Home;
