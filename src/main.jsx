// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App";
// import CartPage from "./components/CartPage.jsx"
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { CartProvider } from "./context/CartContext";

// ReactDOM.createRoot(document.getElementById("root")).render(

//   <CartProvider>

//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<App />} />
//         <Route path="/cart" element={<CartPage />} />
//       </Routes>
//     </BrowserRouter>

//   </CartProvider>

// );



import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
