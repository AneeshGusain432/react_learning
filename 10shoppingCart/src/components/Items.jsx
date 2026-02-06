import React from "react"
import { useCart } from "../context/CartContext"


function Items({name, price}) {
    const cart = useCart()
  return (
    <div>
        <h2>Item name: {name}</h2>
        <h3>price: {price}</h3>
        <button onClick={()=> cart.setItems([...cart.items, {name: name, price: Number(price)}, { id: Date.now() + Math.random()}])}>add to cart</button>
    </div>
  )
}

export default Items