
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartPage from "./components/cartPage";
import { Routes, Route } from "react-router-dom";

export default function App(){

  return(

    <CartProvider>

      <Navbar/>

      <Routes>

        <Route path="/" element={<ProductList/>} />

        <Route path="/cart" element={<CartPage/>} />

      </Routes>

    </CartProvider>

  )
}