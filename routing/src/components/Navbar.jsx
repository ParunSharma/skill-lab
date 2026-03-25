import { Link } from "react-router-dom"
import React from "react"

function Navbar() {
  return (
    <div>
      <ul className="nav">
  <li className="nav-item">
    <Link className="nav-link active" aria-current="page" to="/">Home</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link" to="about">About</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link" to="contact">Contact</Link>
  </li>
 
</ul>
    </div>
  )
}

export default Navbar
