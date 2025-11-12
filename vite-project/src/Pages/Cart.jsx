import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'

function Cart() {
    const {cart} = useContext(CartContext)
  return (
    <div>
      {cart.map((item, index) => {
        return (
            <div key={index}>
                <h3>{item.title}</h3>
                <p>{item.price}</p>
            </div>
        )
      })}
    </div>
  )
}

export default Cart