import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart(){

  const { cart, removeFromCart } = useContext(CartContext);

  return(
    <div>
      <h2>Cart Items</h2>

      {cart.map((item)=>(
        <div key={item.id}>
          <h4>{item.title}</h4>
          <button onClick={()=>removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

    </div>
  )
}