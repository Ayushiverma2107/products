
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList(){

  const [products,setProducts] = useState([]);

  useEffect(()=>{

    fetch("https://dummyjson.com/products?limit=8")
      .then(res=>res.json())
      .then(data=>setProducts(data.products))

  },[])

  return(

    <div style={{display:"grid",
    gridTemplateColumns:"repeat(4,1fr)",
    gap:"20px"}}>

      {products.map(item => (

        <ProductCard key={item.id} product={item}/>
      ))}

    </div>

  )

}