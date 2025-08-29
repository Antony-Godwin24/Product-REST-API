import React,{useState} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from './api';
const Form = () => {
    const [prodId,setProdId]=useState('');
    const [prodName,setProdName]=useState('');
    const [prodPrice,setProdPrice]=useState('');
    const [prodDesc,setProdDesc]=useState('');
    const navigate=useNavigate();
    const handleSubmit=async(e)=>{
        e.preventDefault()
        try{
            const res=await api.post('http://localhost:3500/products',{
                prodId:prodId,
                prodName:prodName,
                prodPrice:prodPrice,
                prodDesc:prodDesc
            }
            );
            if(res.data.message.includes('added')){
                toast.success('added')
                navigate('/home')
            }
            console.log(res.data);
        }catch(err){
            console.log(err);
        }
    }
  return (
    <div>
        <h1>Add Product</h1>
      <form onSubmit={handleSubmit}>
        <input type="number" name='prodId' value={prodId} onChange={(e)=>setProdId(e.target.value)} placeholder='Enter product ID' required/>
        <input type="text" name='prodName' value={prodName} onChange={(e)=>setProdName(e.target.value)} placeholder='Enter product Name' required/>
        <input type="number" name='prodPrice' value={prodPrice} onChange={(e)=>setProdPrice(e.target.value)} placeholder='Enter product Price' required/>
        <input type="text" name='prodDesc' value={prodDesc} onChange={(e)=>setProdDesc(e.target.value)} placeholder='Enter product Description' required/>
        <button type='submit'>Add Product</button>
      </form>
    </div>
  )
}

export default Form
