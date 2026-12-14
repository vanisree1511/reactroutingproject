import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import About from "./components/About"
import Contact from "./components/Contact"
import Products from "./components/Products"
import ErrorPage from "./components/ErrorPage"
import DisplayProducts from "./components/DisplayProducts"
import { useEffect, useState } from "react"
import Cart from "./components/Cart"
function App() {
  // cart functionality
    const [cart,setCart]=useState(()=>{
    return JSON.parse(localStorage.getItem('cart'))||[];
    }
  );
    useEffect(()=>{
      localStorage.setItem("cart",JSON.stringify(cart));
    },[cart]);
  return (
    <>
      <BrowserRouter>
        <Navbar cart={cart} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={
            <>
              <Home />
            </>
          } />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />}>
            <Route index element={<DisplayProducts cart={cart} setCart={setCart}/>}/>
            <Route path=":categoryname" element={<DisplayProducts cart={cart} setCart={setCart} />} />


          </Route>
          <Route path="/products/cart" element={<Cart  cart={cart} setCart={setCart}/>} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>

      </BrowserRouter>
    </>
  )
}
export default App



