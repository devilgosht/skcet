// import React, { useState, useEffect,createContext } from 'react'
// import './Product.css'
// import { useNavigate } from 'react-router-dom';
// import PD from './PD';
// import { productContext } from 'react';

// export const productContext=createContext();

// function Product() {
//     const [product,setProduct]=useState([])
//     const [sp, setSp] = useContext(productContext)
//     const navigate = useNavigate();

//     useEffect(() => {
//         fetch(`${process.env.REACT_APP_API_URL}`)
//         .then((res) => res.json())
//         .then((data) => setProduct(data));
//     }, [] );
//     const handleSp = (p) => {
//       setSp(p);
//       navigate("/product-details")
//     }
//     function handleCart(p){
//       let c=Cart;
//       c.push(p)
//       setCart(c)
//       navigate('/cart')
//     }
//   return (
//     <div className='prod'>
//       {product.map((p, i) => {
//         return (
//           <div className='card' onClick={()=> handleSp(p)} key={i} >
//           <img src={p.image} alt='image' height={100} width={50} />
//           <h6>{p.title}</h6>
//           <p>Price : ${p.price}</p>
//           <button onClick={()=>handleCart}>Add to Cart</button>
//           </div>
//         );
//       })
//       }
//     </div>
//   )
// }

// export default Product


import React, { useState, useEffect, createContext, useContext } from 'react'
import './Product.css'
import { useNavigate } from 'react-router-dom';
import PD from './PD';
// The import below was removed as it caused the "already declared" error:
// import { productContext } from 'react'; 

// This line declares the context correctly within this file's scope
export const productContext=createContext();

function Product() {
    const [product,setProduct]=useState([])
    // Assuming you have a Provider wrapping this component that supplies [state, setState]
    const [sp, setSp] = useContext(productContext) 
    const navigate = useNavigate();

    useEffect(() => {
        // NOTE: If you are using Vite, you may need to use import.meta.env.VITE_APP_API_URL
        fetch(`${process.env.REACT_APP_API_URL}`)
        .then((res) => res.json())
        .then((data) => setProduct(data));
    }, [] );

    const handleSp = (p) => {
      setSp(p);
      navigate("/product-details")
    }

    // NOTE: 'Cart', 'setCart' and 'CartContext' are not defined in this snippet.
    // This function will cause errors until defined globally or passed via props/context.
    function handleCart(p){
      // This logic needs a defined 'Cart' state/context
      /*
      let c=Cart; 
      c.push(p)
      setCart(c)
      */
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
          {/* Fix: use an arrow function here to call handleCart with the product 'p' */}
          <button onClick={(e)=>{e.stopPropagation(); handleCart(p)}}>Add to Cart</button> 
          </div>
        );
      })
      }
    </div>
  )
}

export default Product
