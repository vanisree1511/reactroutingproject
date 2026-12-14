import React from 'react'
import {Link,NavLink, useNavigate} from 'react-router-dom';
import './Navbar.css';
function Navbar({cart}) {


  const navigate=useNavigate();
  function change(){
    let v=document.getElementById("productname").value;
   navigate(`/products?search=${v}`) 
  }
  return (
    <>
    <nav className='nav'>
        <ul className='parent'>
           
           <li><NavLink to="/home" className='navlink'>Home</NavLink></li>
           <li><Link to="/about" className='navlink'>About</Link></li>
           <li><Link to="/contact" className='navlink'>Contact</Link></li>
           <li><Link to="/products" className='navlink'>Products</Link></li>
            <li><Link to="/products/cart" className='navlink'><i class="bi bi-cart-x"></i>{cart.length}</Link></li>
           <li><input type='text' placeholder='enter the productname' id="productname"/>
           <button onClick={change}>search</button>
           </li>
        </ul>
    </nav>
    </>
  )
}

export default Navbar
