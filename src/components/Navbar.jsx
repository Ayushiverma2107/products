
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Navbar(){

  const { cart } = useContext(CartContext);

  const navigate = useNavigate();

  return(

    <div style={{display:"flex",justifyContent:"space-between"}}>
     <h2
  style={{
    cursor: "pointer",
    color: "#3f363e",
    fontWeight: "bold"
  }}
  onClick={() => navigate("/")}>
  My Store
</h2>

      <div style={{cursor:"pointer"}} onClick={()=>navigate("/cart")}>
        🛒 {cart.length}
      </div>
    </div>
  )

}