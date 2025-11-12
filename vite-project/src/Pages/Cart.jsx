import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'; 

function Cart() {
    const  { cart } = useContext(CartContext)
  return (
    <div>
      {/* Corrected .map syntax and added the required 'key' prop */}
      // amazonq-ignore-next-line
      {cart.map((item, index) => { 
        return (
            <div key={item.id || index}> 
                <h3>{item.title}</h3>
                <p>{item.price}</p>
            </div>
        )
      })}
    </div>
  )
}

export default Cart
