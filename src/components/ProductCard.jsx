// 


import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({product}){

  const { addToCart } = useContext(CartContext);

  return(

    <div style={{border:"1px solid gray",padding:"10px"}}>

      <img src={product.thumbnail} width="120"/>

      <h4>{product.title}</h4>

      <p>${product.price}</p>

      <button onClick={()=>addToCart(product)}>
        Add To Cart
      </button>

    </div>

  )

}