import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import watches from './data/Watches1.js';
import electronics from './data/Electronics.js';
import mens from './data/Mens.js';
import womens from './data/Womens.js';
import './Displayproducts.css';

function DisplayProducts({cart,setCart}) {

  const [searchparams] = useSearchParams();
  const val = searchparams.get('search');



  const { categoryname } = useParams();
  let data = [];

  if (categoryname === "watch") {
    data = watches;
  }
  else if (categoryname === "shirt") {
    data = mens;
  }
  else if (categoryname === "electronic") {
    data = electronics;
  }
  else if (categoryname === "bag") {
    data = womens;
  }
  else {
    data = [...mens, ...womens, ...electronics, ...watches];
  }

  if (val) {
    data = data.filter((x) => x.name.toLowerCase().includes(val.toLowerCase()));
  }

  function addItem(xid){
   let obj=data.find((x)=>x.id===(Number)(xid));
   let exist=cart.some((x)=>x.id===obj.id);
   if(exist){
    alert('product already exist');
   }
    else{
      alert('product added succesfully');
      setCart([...cart,{...obj,quantity:1}]);
    }
    

  }
  if (data.length == 0) {

    return (<h1>Product is not found</h1>)
  }

  return (
    <div className="product-container">

      {
        data.map((x) => (
          <div className="product-card" key={x.id}>

            <img src={x.image} alt={x.name} />

            <h3>{x.name}</h3>

            <p className="product-price">₹{x.price}</p>

            <button onClick={()=>addItem(x.id)}>Add to Cart</button>

          </div>
        ))
      }

    </div>
  )
}


export default DisplayProducts;