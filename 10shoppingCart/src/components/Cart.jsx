import React from 'react'
import { useCart } from '../context/CartContext'


function Cart() {
    const cart = useCart()

    const total = cart.items.reduce((sum, items) => sum + (Number(items.price) || 0), 0)
    
  return (
    <div>
        <h1>Cart</h1>
        {cart && cart.items.map((item) => (
            <h3 key={item.id}>{item.name}  {item.price}</h3>)
        )}
        <h4>total bill: {total}</h4>
    </div>
  )
}

export default Cart