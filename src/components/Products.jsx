import React from 'react'
import { Link,NavLink, Outlet } from 'react-router-dom'
function Products() {
  return (
    <div>
     <ul className='parent'>
           
           <li><NavLink to="watch" className='navlink' style={{color:"black"}}>Watches</NavLink></li>
           <li><Link to="shirt" className='navlink' style={{color:"black"}}>Shirts</Link></li>
           <li><Link to="electronic" className='navlink' style={{color:"black"}}>Electronics</Link></li>
           <li><Link to="bag" className='navlink' style={{color:"black"}}>Bags</Link></li>

        </ul>
          <Outlet/>
    </div>
  
  )
}

export default Products
