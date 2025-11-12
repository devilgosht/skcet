import React, { useState, useEffect,createContext } from 'react'
import './Product.css'
import { useNavigate } from 'react-router-dom';
import PD from './PD';
import { productContext } from 'react';

export const productContext=createContext();

function Product() {
    const [product,setProduct]=useState([])
    const [sp, setSp] = useContext(productContext)
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_URL}`)
        .then((res) => res.json())
        .then((data) => setProduct(data));
    }, [] );
    const handleSp = (p) => {
      setSp(p);
      navigate("/product-details")
    }
    function handleCart(p){
      let c=Cart;
      c.push(p)
      setCart(c)
      navigate('/cart')
    }
  return (
    <div className='prod'>
      {product.map((p, i) => {
        return (
          <div className='card' onClick={()=> handleSp(p)} key={i} >
          <img src={p.image} alt='image' height={100} width={50} />
          <h6>{p.title}</h6>
          <p>Price : ${p.price}</p>
          <button onClick={()=>handleCart}>Add to Cart</button>
          </div>
        );
      })
      }
    </div>
  )
}

export default Product
