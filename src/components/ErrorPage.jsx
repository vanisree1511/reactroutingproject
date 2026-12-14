import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
function ErrorPage() {
  const navigate =useNavigate();
  return (
    <div>
      <h1>404 Page Not Found</h1>
      <button onClick={()=>{navigate("/contact")}}>goback</button>
    </div>
  )
}

export default ErrorPage
