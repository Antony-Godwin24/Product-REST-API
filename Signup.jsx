import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [uname, setUname] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
     if (!validateEmail(email)) {
      toast.error("Invalid email format! Please enter a valid email.");
      return;
    }
    try {
      const res = await axios.post('http://localhost:3500/signup', { email, uname, password });
      if (res.data.message.includes('registered')) {
        toast.success('Signup successful! Please login.');
        navigate('/login');
      } else {
        toast.error('Signup failed!');
      }
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong!');
    }
  };

  return (
    <div>
      <h1>Signup</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email: </label>
          <input type="email" name="email" placeholder="Enter your email" requiredvalue={email}onChange={(e) => setEmail(e.target.value)}  />
        </div>

        <div>
          <label>Username: </label>
          <input type="text" name="uname" placeholder="Enter username" requiredvalue={uname}onChange={(e) => setUname(e.target.value)} />
        </div>

        <div>
          <label>Password: </label>
          <input 
            type="password" name="password" placeholder="Enter your password"  required value={password} onChange={(e) => setPassword(e.target.value)} 
          />
        </div>

        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default Signup;
