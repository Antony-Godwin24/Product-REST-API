import './App.css';
import Login from './Login.jsx';
import Home from './Home.jsx';
import React from 'react';
import Signup from './Signup.jsx';
import Dashboard from './Dashboard.jsx'
import Form from './Form.jsx';
import Get from './Get.jsx'
import Update from './Update.jsx'
import Delete from './Delete.jsx'
import Logout from './Logout.jsx'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/postProduct" element={<Form />} />
        <Route path='/getProduct' element={<Get />} />
        <Route path='/updateProduct' element={<Update />} />
        <Route path='/deleteProduct' element={<Delete />} />
        <Route path='/logout' element={<Logout />} />
      </Routes>
      <ToastContainer />
    </div>
  );
}

export default App;
