import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartPage(){

  const { cart, increaseQty, decreaseQty, removeItem } = useContext(CartContext);

  return(

    <div>

      <h2>Cart Items</h2>

      {cart.map(item => (

        <div key={item.id} className="cart-item">

          {/* Product Image */}
          <img src={item.thumbnail} alt={item.title} width="100"/>

          <h3>{item.title}</h3>

          <p>Price: ${item.price}</p>

          <button onClick={()=>decreaseQty(item.id)}> - </button>

          <span>{item.qty}</span>

          <button onClick={()=>increaseQty(item.id)}> + </button>

          <button onClick={()=>removeItem(item.id)}>Remove</button>

        </div>

      ))}

    </div>

  )
}