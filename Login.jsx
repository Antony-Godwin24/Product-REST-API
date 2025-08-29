import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import api from './api'; 


const Login = () => {
  const [email, setEmail] = useState('');
  const [uname, setUname] = useState('');
  const [password, setPassword] = useState('');
    const Navigate=useNavigate();
  const handleSubmit = async(e) => {
    e.preventDefault(); 
    try{
            const res = await api.post('/login', { email, uname, password });        
        if(res.data.message.includes('success')) {
            localStorage.setItem('accessToken', res.data.accessToken);
            localStorage.setItem('refreshToken', res.data.refreshToken);
            Navigate('/home')
        }
        else{
            toast.error('login failed')
        }
    }catch(err){
        console.log(err)
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email: </label>
          <input 
            type="email" 
            name="email" 
            placeholder="Enter your email" 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)} 
          />
        </div>

        <div>
          <label>Username: </label>
          <input 
            type="text" 
            name="uname" 
            placeholder="Enter username" 
            required
            value={uname}
            onChange={(e) => setUname(e.target.value)} 
          />
        </div>

        <div>
          <label>Password: </label>
          <input 
            type="password" 
            name="password" 
            placeholder="Enter your password" 
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
          />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
